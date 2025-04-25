package bham.team.service;

import bham.team.domain.Event;
import bham.team.domain.Society;
import bham.team.domain.Tag;
import bham.team.repository.EventRepository;
import bham.team.repository.SocietyRepository;
import bham.team.service.criteria.EventSpecification;
import bham.team.service.criteria.SocietySpecification;
import bham.team.service.dto.SearchResultDTO;
import bham.team.service.dto.SearchResultDTO.SearchResultType;
import bham.team.service.util.SimilarityUtil;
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
    private static final Map<String, Double> EVENT_WEIGHTS = Map.of("title", 0.5, "description", 0.3, "location", 0.2);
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

        // --- Branch Logic: Handle text query separately for scoring/sorting ---

        if (isTextSearch) {
            // *** HYBRID APPROACH for Text Queries ***

            List<SearchResultDTO> scoredResults = new ArrayList<>();
            long totalScoredCandidates = 0;

            // 1. Fetch Candidates from DB based on filter type
            if ("society".equals(effectiveFilter) || "all".equals(effectiveFilter)) {
                Specification<Society> societySpec = SocietySpecification.createSpecification(query, tagIds);
                List<Society> societyCandidates = societyRepository.findAll(societySpec); // Correct call for JpaSpecificationExecutor
                log.debug("Fetched {} society candidates for scoring.", societyCandidates.size());
                List<SearchResultDTO> societyDTOs = societyCandidates
                    .stream()
                    .map(s -> mapSocietyToDTO(s, computeSocietyScore(s, query))) // Calculate score
                    .collect(Collectors.toList());
                scoredResults.addAll(societyDTOs);
                totalScoredCandidates += societyCandidates.size(); // Using candidate size before potential filtering
            }

            if ("event".equals(effectiveFilter) || "all".equals(effectiveFilter)) {
                // Apply date filter within the specification for events
                Specification<Event> eventSpec = EventSpecification.createSpecification(query, parsedStartDate, parsedEndDate);
                List<Event> eventCandidates = eventRepository.findAll(eventSpec); // Correct call for JpaSpecificationExecutor
                log.debug("Fetched {} event candidates for scoring.", eventCandidates.size());
                List<SearchResultDTO> eventDTOs = eventCandidates
                    .stream()
                    .map(e -> mapEventToDTO(e, computeEventScore(e, query))) // Calculate score
                    .collect(Collectors.toList());
                scoredResults.addAll(eventDTOs);
                totalScoredCandidates += eventCandidates.size(); // Add event candidate count
            }

            // 2. Sort all scored candidates by score descending
            scoredResults.sort(Comparator.comparing(SearchResultDTO::getScore, Comparator.reverseOrder()));

            // 3. Apply Manual Pagination
            int start = (int) pageable.getOffset();
            int end = Math.min((start + pageable.getPageSize()), scoredResults.size());
            List<SearchResultDTO> pageContent = (start <= end) ? scoredResults.subList(start, end) : Collections.emptyList();

            log.debug(
                "Returning page {} (size {}) of scored results. Total candidates before pagination: {}",
                pageable.getPageNumber(),
                pageContent.size(),
                scoredResults.size() // Log size of list before subList
            );

            // 4. Return PageImpl
            // Use scoredResults.size() as total elements for pagination display
            return new PageImpl<>(pageContent, pageable, scoredResults.size());
        } else {
            // *** OPTIMIZED DB PAGINATION for Non-Text Queries ***
            log.debug("No text query present, using DB pagination approach.");

            if ("society".equals(effectiveFilter)) {
                Specification<Society> spec = SocietySpecification.createSpecification(null, tagIds); // No query text
                Page<Society> societyPage = societyRepository.findAll(spec, pageable); // Correct call for JpaSpecificationExecutor
                log.debug("Found {} societies (no query) for page {}", societyPage.getNumberOfElements(), pageable.getPageNumber());
                return societyPage.map(society -> mapSocietyToDTO(society, 0.0));
            } else if ("event".equals(effectiveFilter)) {
                Specification<Event> spec = EventSpecification.createSpecification(null, parsedStartDate, parsedEndDate); // No query text
                Page<Event> eventPage = eventRepository.findAll(spec, pageable); // Correct call for JpaSpecificationExecutor
                log.debug("Found {} events (no query) for page {}", eventPage.getNumberOfElements(), pageable.getPageNumber());
                return eventPage.map(event -> mapEventToDTO(event, 0.0));
            } else { // "all" filter, no query
                // Fetch pages separately using DB pagination
                Specification<Society> societySpec = SocietySpecification.createSpecification(null, tagIds);
                Page<Society> societyPage = societyRepository.findAll(societySpec, pageable); // Correct call
                Specification<Event> eventSpec = EventSpecification.createSpecification(null, parsedStartDate, parsedEndDate);
                Page<Event> eventPage = eventRepository.findAll(eventSpec, pageable); // Correct call

                log.debug(
                    "Found {} societies and {} events (no query) for 'all' filter page {}",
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
                List<SearchResultDTO> combinedContent = Stream.concat(societyDTOs.stream(), eventDTOs.stream()).collect(
                    Collectors.toList()
                );
                long combinedTotal = societyPage.getTotalElements() + eventPage.getTotalElements();

                return new PageImpl<>(combinedContent, pageable, combinedTotal);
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

    private SearchResultDTO mapSocietyToDTO(Society society, double score) {
        return new SearchResultDTO(
            SearchResultType.SOCIETY,
            society.getId(),
            society.getTitle(),
            society.getTagline(), // subtitle
            score,
            society.getLogo(),
            society.getLogoContentType(),
            null,
            null,
            null,
            null,
            null
        );
    }

    private SearchResultDTO mapEventToDTO(Event event, double score) {
        return new SearchResultDTO(
            SearchResultType.EVENT,
            event.getId(),
            event.getTitle(),
            event.getLocation(), // subtitle
            score,
            event.getEventPoster(),
            event.getEventPosterContentType(),
            event.getSociety() != null ? event.getSociety().getId() : null,
            event.getSociety() != null ? event.getSociety().getTitle() : null,
            event.getDate() != null ? event.getDate().toString() : null, // Keep standard Instant toString()
            event.getDuration(),
            event.getTicketPrice() != null ? event.getTicketPrice().toPlainString() : null
        );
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
