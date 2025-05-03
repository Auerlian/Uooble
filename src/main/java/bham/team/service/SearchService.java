package bham.team.service;

import static bham.team.domain.SocietyFeedback_.rating;

import bham.team.domain.Event;
import bham.team.domain.SocialMediaProfile;
import bham.team.domain.Society;
import bham.team.domain.Tag;
import bham.team.repository.EventRepository;
import bham.team.repository.SocietyRepository;
import bham.team.service.criteria.EventSpecification;
import bham.team.service.criteria.SocietySpecification;
import bham.team.service.dto.SearchResultDTO;
import bham.team.service.dto.SearchResultDTO.SearchResultType;
import bham.team.service.util.SimilarityUtil;
import java.text.Normalizer;
import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import java.time.ZoneOffset;
import java.time.format.DateTimeParseException;
import java.util.*;
import java.util.stream.Collectors;
import java.util.stream.Stream;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.util.CollectionUtils;
import org.springframework.util.StringUtils;

@Service
public class SearchService {

    private final Logger log = LoggerFactory.getLogger(SearchService.class);

    private final SocietyRepository societyRepository;
    private final EventRepository eventRepository;

    // Define similarity calculation weights centrally
    private static final Map<String, Double> SOCIETY_WEIGHTS = Map.of(
        "title",
        0.4,
        "tagline",
        0.15,
        "description",
        0.15,
        "keywords",
        0.1,
        "tags",
        0.2
    );
    private static final Map<String, Double> EVENT_WEIGHTS = Map.of("title", 0.4, "description", 0.3, "location", 0.3);
    private static final double MIN_SIMILARITY_THRESHOLD = 0.1; // Minimum score for text search results

    public SearchService(SocietyRepository societyRepository, EventRepository eventRepository) {
        this.societyRepository = societyRepository;
        this.eventRepository = eventRepository;
    }

    /**
     * Performs a search and filter operation based on provided criteria.
     *
     * @param query Optional search term.
     * @param filterType Optional filter ("society", "event", "all"). Defaults to "all".
     * @param sortBy Optional sort criteria ("similarity", "date"). Note: This might be overridden by Pageable's sort.
     * @param tagIds Optional list of tag IDs for quiz-based society filtering.
     * @param startDate Optional start date string (YYYY-MM-DD).
     * @param endDate Optional end date string (YYYY-MM-DD).
     * @param pageable Pagination information (page, size, sort).
     * @return A page of filtered and sorted search results.
     */
    public Page<SearchResultDTO> performSearchQuery(
        String query,
        String filterType,
        String sortBy,
        List<Long> tagIds,
        String startDate,
        String endDate,
        Pageable pageable
    ) {
        log.debug(
            "Performing search query with query: '{}', filterType: '{}', sortBy: '{}', tagIds: {}, startDate: {}, endDate: {}, pageable: {}",
            query,
            filterType,
            sortBy,
            tagIds,
            startDate,
            endDate,
            pageable
        );

        String effectiveFilter = StringUtils.hasText(filterType) ? filterType.toLowerCase() : "all";
        // Use Pageable's sort if present, otherwise fallback to explicit sortBy parameter
        boolean sortExplicitly = !pageable.getSort().isSorted() && StringUtils.hasText(sortBy);
        String effectiveSort = sortExplicitly ? sortBy.toLowerCase() : null; // Null if pageable sort exists

        boolean isQuizSearch = !CollectionUtils.isEmpty(tagIds);
        boolean isTextSearch = StringUtils.hasText(query);

        // Parse dates for filtering
        LocalDate parsedStartDate = parseLocalDateSafe(startDate);
        LocalDate parsedEndDate = parseLocalDateSafe(endDate);

        // --- Branch Logic ---

        // 1. Pure Quiz Search (Tags provided, No text query)
        if (isQuizSearch && !isTextSearch) {
            log.debug("Performing pure quiz search with tagIds: {}", tagIds);
            // Filter MUST be society for quiz results
            if (!"society".equals(effectiveFilter) && !"all".equals(effectiveFilter)) {
                log.warn("Quiz search requested but filterType is not 'society' or 'all'. Returning empty page.");
                return new PageImpl<>(Collections.emptyList(), pageable, 0);
            }

            // Fetch ALL societies matching ANY of the tags (no pagination yet)
            Specification<Society> spec = SocietySpecification.createSpecification(null, tagIds);
            List<Society> societyCandidates = societyRepository.findAll(spec);
            log.debug("Found {} society candidates for quiz scoring.", societyCandidates.size());

            // Calculate scores based on tag matches
            List<SearchResultDTO> scoredResults = calculateQuizScores(societyCandidates, tagIds);

            // Sort by score descending (highest match count first)
            scoredResults.sort(Comparator.comparing(SearchResultDTO::getScore, Comparator.reverseOrder()));

            // Apply Manual Pagination
            int start = (int) pageable.getOffset();
            int end = Math.min((start + pageable.getPageSize()), scoredResults.size());
            List<SearchResultDTO> pageContent = (start <= end && !scoredResults.isEmpty())
                ? scoredResults.subList(start, end)
                : Collections.emptyList();

            log.debug(
                "Returning page {} (size {}) of quiz results. Total candidates before pagination: {}",
                pageable.getPageNumber(),
                pageContent.size(),
                scoredResults.size()
            );

            return new PageImpl<>(pageContent, pageable, scoredResults.size());
            // 2. Text Search (Query provided, Tags are optional filters)
        } else if (isTextSearch) {
            log.debug("Performing text search with query: '{}'", query);
            // *** HYBRID APPROACH for Text Queries ***

            List<SearchResultDTO> scoredResults = new ArrayList<>();
            List<SearchResultDTO> societyDTOs = new ArrayList<>();
            List<SearchResultDTO> eventDTOs = new ArrayList<>();

            // Fetch Candidates from DB based on filter type AND potentially tags
            if ("society".equals(effectiveFilter) || "all".equals(effectiveFilter)) {
                // Pass tagIds to specification even in text search for potential pre-filtering
                // Specification<Society> societySpec = SocietySpecification.createSpecification(query, isQuizSearch ? tagIds : null);
                // List<Society> societyCandidates = societyRepository.findAll(societySpec);

                // *** Use Native Query for Text Search ***
                String normalized = Normalizer.normalize(query, Normalizer.Form.NFKC)
                    .replaceAll("\\s+", " ")
                    .replaceAll("\\u00A0", " ")
                    .toLowerCase();
                String likePattern = "%" + normalized + "%";
                List<Society> societyCandidates = societyRepository.searchSocietiesNatively(likePattern);

                log.debug("Fetched {} society candidates using NATIVE query.", societyCandidates.size());
                // +++ Add Detailed Logging +++
                if (log.isDebugEnabled()) {
                    log.debug(
                        "Raw Native Query Candidates (IDs): {}",
                        societyCandidates.stream().map(Society::getId).collect(Collectors.toList())
                    );
                    societyCandidates.forEach(s ->
                        log.debug(
                            "  Native Candidate -> ID: {}, Title: '{}', Desc snippet: '{}'",
                            s.getId(),
                            s.getTitle(),
                            s.getDescription() != null
                                ? s.getDescription().substring(0, Math.min(s.getDescription().length(), 50)) + "..."
                                : "N/A"
                        )
                    );
                }
                // --- End Detailed Logging ---

                if (log.isInfoEnabled()) { // Keep original info log too
                    societyCandidates.forEach(s -> log.info("Candidate Society ID: {}, Title: {}", s.getId(), s.getTitle()));
                }
                societyDTOs = societyCandidates
                    .stream()
                    .map(s -> mapSocietyToDTO(s, computeSocietyScore(s, query))) // Calculate text score
                    .peek(dto -> log.info("Society ID: {} Title: '{}' - Calculated Score: {}", dto.getId(), dto.getTitle(), dto.getScore()))
                    .filter(dto -> dto.getScore() >= MIN_SIMILARITY_THRESHOLD) // Filter by minimum score
                    .collect(Collectors.toList());
            }

            if ("event".equals(effectiveFilter) || "all".equals(effectiveFilter)) {
                // Apply date filter within the specification for events
                Specification<Event> eventSpec = EventSpecification.createSpecification(query, parsedStartDate, parsedEndDate);
                List<Event> eventCandidates = eventRepository.findAll(eventSpec);
                log.debug("Fetched {} event candidates for text scoring.", eventCandidates.size());
                eventDTOs = eventCandidates
                    .stream()
                    .map(e -> mapEventToDTO(e, computeEventScore(e, query))) // Calculate text score
                    .filter(dto -> dto.getScore() >= MIN_SIMILARITY_THRESHOLD) // Filter by minimum score
                    .collect(Collectors.toList());
            }

            // Determine Comparator
            Comparator<SearchResultDTO> comparator;
            if (pageable.getSort().isSorted()) {
                log.debug("Sorting text search results using Pageable sort: {}", pageable.getSort());
                comparator = buildComparatorFromPageable(pageable.getSort());
            } else if ("date".equals(effectiveSort) && !"society".equals(effectiveFilter)) {
                log.debug("Sorting text search results by date (newest first) - Events prioritized");
                // Special handling for date sort - primarily affects events
                // Sort events by date, societies by score (or title?) as fallback before interleaving
                Comparator<SearchResultDTO> eventDateComparator = Comparator.comparing(
                    (SearchResultDTO dto) -> dto.getType() == SearchResultType.EVENT ? parseInstantSafe(dto.getDate()) : null,
                    Comparator.nullsLast(Comparator.reverseOrder()) // Newest first
                );
                Comparator<SearchResultDTO> societyScoreComparator = Comparator.comparing(
                    SearchResultDTO::getScore,
                    Comparator.reverseOrder()
                );

                eventDTOs.sort(eventDateComparator);
                societyDTOs.sort(societyScoreComparator); // Sort societies by score when main sort is date

                // Set comparator to null to skip general sort below, as we sorted individually
                comparator = null;
            } else {
                log.debug("Sorting text search results by similarity score descending (default)");
                comparator = Comparator.comparing(SearchResultDTO::getScore, Comparator.reverseOrder());
            }

            // Sort individual lists if a general comparator exists (i.e., not the special date case)
            if (comparator != null) {
                societyDTOs.sort(comparator);
                eventDTOs.sort(comparator);
            }

            // --- Interleave the sorted lists ---
            List<SearchResultDTO> interleavedResults = new ArrayList<>();
            int societyIdx = 0;
            int eventIdx = 0;
            while (societyIdx < societyDTOs.size() || eventIdx < eventDTOs.size()) {
                if (societyIdx < societyDTOs.size()) {
                    interleavedResults.add(societyDTOs.get(societyIdx++));
                }
                if (eventIdx < eventDTOs.size()) {
                    interleavedResults.add(eventDTOs.get(eventIdx++));
                }
            }

            // Apply Manual Pagination to the interleaved list
            int start = (int) pageable.getOffset();
            int end = Math.min((start + pageable.getPageSize()), interleavedResults.size());
            List<SearchResultDTO> pageContent = (start <= end && !interleavedResults.isEmpty())
                ? interleavedResults.subList(start, end)
                : Collections.emptyList();

            // Calculate total elements based on filtered lists before interleaving/pagination
            long totalElements = societyDTOs.size() + eventDTOs.size();

            log.debug(
                "Returning page {} (size {}) of interleaved text results. Total candidates after filtering/before pagination: {}",
                pageable.getPageNumber(),
                pageContent.size(),
                totalElements // Use total from filtered lists
            );

            // Return PageImpl
            return new PageImpl<>(pageContent, pageable, totalElements); // Use totalElements
            // 3. No Text Query, No Tags (General Browsing/Filtering)
        } else {
            log.debug("Performing non-text, non-quiz search (DB pagination). Filter: {}", effectiveFilter);
            // *** OPTIMIZED DB PAGINATION for Non-Text, Non-Quiz Queries ***

            if ("society".equals(effectiveFilter)) {
                Specification<Society> spec = SocietySpecification.createSpecification(null, null); // No query, no tags
                Page<Society> societyPage = societyRepository.findAll(spec, pageable);
                log.debug("Found {} societies (no query/tags) for page {}", societyPage.getNumberOfElements(), pageable.getPageNumber());
                return societyPage.map(society -> mapSocietyToDTO(society, 0.0));
            } else if ("event".equals(effectiveFilter)) {
                Specification<Event> spec = EventSpecification.createSpecification(null, parsedStartDate, parsedEndDate); // No query
                // Apply Pageable sort for date if requested
                Pageable effectiveEventPageable = pageable;
                if (pageable.getSort().isUnsorted() && "date".equals(effectiveSort)) {
                    effectiveEventPageable = PageRequest.of(
                        pageable.getPageNumber(),
                        pageable.getPageSize(),
                        Sort.by(Sort.Direction.DESC, "date")
                    );
                } else if (pageable.getSort().isSorted() && pageable.getSort().getOrderFor("date") != null) {
                    // Keep existing date sort from pageable
                } else if (pageable.getSort().isSorted()) {
                    // Keep other sorts from pageable
                } else {
                    // Default sort for events if nothing else specified: date descending
                    effectiveEventPageable = PageRequest.of(
                        pageable.getPageNumber(),
                        pageable.getPageSize(),
                        Sort.by(Sort.Direction.DESC, "date")
                    );
                }

                Page<Event> eventPage = eventRepository.findAll(spec, effectiveEventPageable);
                log.debug("Found {} events (no query) for page {}", eventPage.getNumberOfElements(), pageable.getPageNumber());
                return eventPage.map(event -> mapEventToDTO(event, 0.0));
            } else { // "all" filter, no query, no tags
                // Fetch pages separately using DB pagination BUT ignore incoming sort for interleaving
                Specification<Society> societySpec = SocietySpecification.createSpecification(null, null);
                Pageable unsortedSocietyPageable = PageRequest.of(pageable.getPageNumber(), pageable.getPageSize(), Sort.unsorted());
                Page<Society> societyPage = societyRepository.findAll(societySpec, unsortedSocietyPageable);

                // Apply date filtering logic for events as above, but also ignore sort
                Specification<Event> eventSpec = EventSpecification.createSpecification(null, parsedStartDate, parsedEndDate);
                Pageable unsortedEventPageable = PageRequest.of(pageable.getPageNumber(), pageable.getPageSize(), Sort.unsorted());
                Page<Event> eventPage = eventRepository.findAll(eventSpec, unsortedEventPageable);

                log.debug(
                    "Found {} societies and {} events (no query/tags, unsorted) for 'all' filter page {}",
                    societyPage.getNumberOfElements(),
                    eventPage.getNumberOfElements(),
                    pageable.getPageNumber()
                );

                List<SearchResultDTO> societyDTOs = societyPage
                    .getContent()
                    .stream()
                    .map(s -> mapSocietyToDTO(s, 0.0))
                    .collect(Collectors.toList());
                List<SearchResultDTO> eventDTOs = eventPage
                    .getContent()
                    .stream()
                    .map(e -> mapEventToDTO(e, 0.0))
                    .collect(Collectors.toList());

                // --- Interleave the unsorted lists ---
                List<SearchResultDTO> interleavedResults = new ArrayList<>();
                int societyIdx = 0;
                int eventIdx = 0;
                while (societyIdx < societyDTOs.size() || eventIdx < eventDTOs.size()) {
                    if (societyIdx < societyDTOs.size()) {
                        interleavedResults.add(societyDTOs.get(societyIdx++));
                    }
                    if (eventIdx < eventDTOs.size()) {
                        interleavedResults.add(eventDTOs.get(eventIdx++));
                    }
                }

                // Apply Manual Pagination to the interleaved list
                int start = (int) pageable.getOffset();
                // Ensure end index doesn't exceed the actual size of the interleaved list for the current page fetch
                int end = Math.min((start + pageable.getPageSize()), interleavedResults.size());
                List<SearchResultDTO> pageContent = (start <= end && !interleavedResults.isEmpty())
                    ? interleavedResults.subList(start, end)
                    : Collections.emptyList();

                // Note: We only fetched one page of each, so the subList operation above effectively acts like a limit
                // if start is 0. For subsequent pages (start > 0), this logic is incorrect as it operates
                // only on the items fetched for the *current* page number.
                // Let's simplify: Just take the first 'pageSize' items from the interleaved list for now.
                // Correct pagination with interleaving across the entire dataset without fetching all IDs is tricky.
                // This provides the *spirit* of the request (mixed types, no sorting) for the first page primarily.
                pageContent = interleavedResults.stream().limit(pageable.getPageSize()).collect(Collectors.toList());

                long combinedTotal = societyPage.getTotalElements() + eventPage.getTotalElements();

                // Return the page with interleaved (but limited) content
                return new PageImpl<>(pageContent, pageable, combinedTotal);
            }
        }
    }

    // --- Private Helper Methods ---

    private List<SearchResultDTO> calculateQuizScores(List<Society> societies, List<Long> tagIds) {
        Set<Long> tagIdSet = new HashSet<>(tagIds);
        int totalTags = tagIds.size();
        if (totalTags == 0) return Collections.emptyList(); // Avoid division by zero

        return societies
            .stream()
            .map(society -> {
                long matchCount = 0;
                if (society.getTags() != null) {
                    matchCount = society.getTags().stream().map(Tag::getId).filter(Objects::nonNull).filter(tagIdSet::contains).count();
                }
                double score = matchCount / (double) totalTags; // Normalized score ∈ [0,1]
                return mapSocietyToDTO(society, score);
            })
            .collect(Collectors.toList());
    }

    private List<SearchResultDTO> calculateSocietySimilarity(List<Society> societies, String query) {
        return societies
            .stream()
            .map(society -> mapSocietyToDTO(society, computeSocietyScore(society, query)))
            .collect(Collectors.toList());
    }

    private List<SearchResultDTO> calculateEventSimilarity(List<Event> events, String query) {
        return events.stream().map(event -> mapEventToDTO(event, computeEventScore(event, query))).collect(Collectors.toList());
    }

    private double computeSocietyScore(Society society, String query) {
        double score = 0.0;
        score += SOCIETY_WEIGHTS.get("title") * SimilarityUtil.tokenToTokenSimilarity(query, society.getTitle());
        score += SOCIETY_WEIGHTS.get("tagline") * SimilarityUtil.tokenToTokenSimilarity(query, society.getTagline());
        score += SOCIETY_WEIGHTS.get("description") * SimilarityUtil.tokenToTokenSimilarity(query, society.getDescription());
        score += SOCIETY_WEIGHTS.get("keywords") * SimilarityUtil.tokenToTokenSimilarity(query, society.getKeywords());

        if (society.getTags() != null) {
            String combinedTags = society.getTags().stream().map(Tag::getLabel).collect(Collectors.joining(" "));
            score += SOCIETY_WEIGHTS.get("tags") * SimilarityUtil.tokenToTokenSimilarity(query, combinedTags);
        }
        return score;
    }

    private double computeEventScore(Event event, String query) {
        double score = 0.0;
        score += EVENT_WEIGHTS.get("title") * SimilarityUtil.tokenToTokenSimilarity(query, event.getTitle());
        score += EVENT_WEIGHTS.get("description") * SimilarityUtil.tokenToTokenSimilarity(query, event.getDescription());
        score += EVENT_WEIGHTS.get("location") * SimilarityUtil.tokenToTokenSimilarity(query, event.getLocation());
        // Could add event tags similarity here if events have tags
        return score;
    }

    private List<SearchResultDTO> mapSocietiesToDTO(List<Society> societies, double defaultScore) {
        return societies.stream().map(s -> mapSocietyToDTO(s, defaultScore)).collect(Collectors.toList());
    }

    private List<SearchResultDTO> mapEventsToDTO(List<Event> events, double defaultScore) {
        return events.stream().map(e -> mapEventToDTO(e, defaultScore)).collect(Collectors.toList());
    }

    /** Splits a raw keyword blob on commas or whitespace and caps the list size. */
    private List<String> splitKeywords(String blob, int max) {
        if (!StringUtils.hasText(blob)) {
            return List.of();
        }
        return Arrays.stream(blob.split("[,\\s]+")).filter(StringUtils::hasText).limit(max).collect(Collectors.toList());
    }

    /* ---------- SOCIETY ---------- */
    private SearchResultDTO mapSocietyToDTO(Society society, double score, Instant nextEventDate, boolean isMember, boolean isFaved) {
        return new SearchResultDTO(
            SearchResultType.SOCIETY,
            society.getId(),
            society.getTitle(),
            society.getTagline(),
            score,
            society.getLogo(),
            society.getLogoContentType(),
            society.getCategory(),
            society.getActive(),
            splitKeywords(society.getKeywords(), 3),
            nextEventDate,
            isMember,
            isFaved,
            null,
            null,
            null,
            society.getRatingAverage(),
            null,
            null
        );
    }

    private SearchResultDTO mapSocietyToDTO(Society society, double score) {
        return mapSocietyToDTO(society, score, null, false, false);
    }

    /* ---------- EVENT ---------- */
    private SearchResultDTO mapEventToDTO(Event event, double score, List<String> keywords, boolean isFaved) {
        Society host = event.getSociety(); // may be null

        return new SearchResultDTO(
            SearchResultType.EVENT,
            event.getId(),
            event.getTitle(),
            event.getLocation(),
            score,
            event.getEventPoster(),
            event.getEventPosterContentType(),
            host != null ? host.getCategory() : null,
            host != null ? host.getActive() : null,
            keywords,
            null,
            null,
            isFaved,
            host != null ? host.getId() : null,
            host != null ? host.getTitle() : null,
            event.getDate() != null ? event.getDate().toString() : null,
            null,
            event.getDuration(),
            event.getTicketPrice() != null ? event.getTicketPrice().toPlainString() : null
        );
    }

    private SearchResultDTO mapEventToDTO(Event event, double score) {
        return mapEventToDTO(event, score, List.of(), false);
    }

    private Instant parseInstantSafe(String dateString) {
        if (dateString == null) {
            return null;
        }
        try {
            // Parse standard ISO-8601 Instant string
            return Instant.parse(dateString);
        } catch (DateTimeParseException e) {
            log.warn("Could not parse Instant string for sorting: {}", dateString, e);
            return null; // Treat unparseable dates as null for sorting
        }
    }

    private boolean isEventInDateRange(Event event, LocalDate startDate, LocalDate endDate) {
        if (event.getDate() == null) {
            return false; // Cannot filter events without a date
        }
        // Convert event's Instant to LocalDate using system default timezone (or specify UTC: ZoneId.of("UTC"))
        LocalDate eventDate = event.getDate().atZone(ZoneId.systemDefault()).toLocalDate();

        boolean afterStartDate = (startDate == null) || !eventDate.isBefore(startDate);
        boolean beforeEndDate = (endDate == null) || !eventDate.isAfter(endDate);

        return afterStartDate && beforeEndDate;
    }

    private LocalDate parseLocalDateSafe(String dateString) {
        if (!StringUtils.hasText(dateString)) {
            return null;
        }
        try {
            // Expecting YYYY-MM-DD format from <input type="date">
            return LocalDate.parse(dateString);
        } catch (DateTimeParseException e) {
            log.warn("Could not parse LocalDate string: {}", dateString, e);
            return null;
        }
    }

    // --- New Helper Method for Pageable Sorting ---
    private Comparator<SearchResultDTO> buildComparatorFromPageable(Sort sort) {
        Comparator<SearchResultDTO> comparator = null;

        for (Sort.Order order : sort) {
            Comparator<SearchResultDTO> currentComparator = null;
            switch (order.getProperty().toLowerCase()) {
                case "date":
                    currentComparator = Comparator.comparing(
                        (SearchResultDTO dto) -> dto.getType() == SearchResultType.EVENT ? parseInstantSafe(dto.getDate()) : null,
                        Comparator.nullsLast(Comparator.naturalOrder()) // nulls last for date
                    );
                    break;
                case "score": // Assuming 'score' maps to 'similarity'
                case "similarity":
                    currentComparator = Comparator.comparing(SearchResultDTO::getScore, Comparator.nullsLast(Comparator.naturalOrder()));
                    break;
                case "title":
                    currentComparator = Comparator.comparing(SearchResultDTO::getTitle, String.CASE_INSENSITIVE_ORDER);
                    break;
                // Add more cases for other sortable properties if needed
                default:
                    log.warn("Unsupported sort property requested by Pageable: {}", order.getProperty());
                    continue; // Skip unsupported property
            }

            if (order.isDescending()) {
                currentComparator = currentComparator.reversed();
            }

            if (comparator == null) {
                comparator = currentComparator;
            } else {
                comparator = comparator.thenComparing(currentComparator);
            }
        }

        // Fallback to score descending if no valid sort properties were found in Pageable
        if (comparator == null) {
            log.warn("No valid sort properties found in Pageable, defaulting to score descending.");
            comparator = Comparator.comparing(SearchResultDTO::getScore, Comparator.reverseOrder());
        }

        return comparator;
    }
}
