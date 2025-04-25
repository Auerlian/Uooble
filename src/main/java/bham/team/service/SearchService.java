package bham.team.service;

import bham.team.domain.Event;
import bham.team.domain.Society;
import bham.team.domain.Tag;
import bham.team.repository.EventRepository;
import bham.team.repository.SocietyRepository;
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
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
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

        List<SearchResultDTO> results = new ArrayList<>();

        // Determine which entities to fetch and score
        boolean fetchSocieties = "all".equals(effectiveFilter) || "society".equals(effectiveFilter);
        boolean fetchEvents = ("all".equals(effectiveFilter) || "event".equals(effectiveFilter)) && !isQuizSearch;

        // --- Data Fetching & Scoring ---
        List<Society> societies = fetchSocieties ? societyRepository.findAll() : Collections.emptyList();
        List<Event> events = fetchEvents ? eventRepository.findAll() : Collections.emptyList(); // Use standard findAll

        if (isQuizSearch) {
            results.addAll(calculateQuizScores(societies, tagIds));
        } else if (isTextSearch) {
            if (fetchSocieties) {
                results.addAll(calculateSocietySimilarity(societies, query));
            }
            if (fetchEvents) {
                // Filter events by date *before* calculating similarity
                List<Event> filteredEvents = events
                    .stream()
                    .filter(event -> isEventInDateRange(event, parsedStartDate, parsedEndDate))
                    .collect(Collectors.toList());
                results.addAll(calculateEventSimilarity(filteredEvents, query));
            }
            // Apply threshold only for text search results
            results = results.stream().filter(r -> r.getScore() >= MIN_SIMILARITY_THRESHOLD).collect(Collectors.toList());
        } else {
            // No query, fetch all based on filter (score is 0.0)
            if (fetchSocieties) {
                results.addAll(mapSocietiesToDTO(societies, 0.0));
            }
            if (fetchEvents) {
                // Filter events by date range
                List<Event> filteredEvents = events
                    .stream()
                    .filter(event -> isEventInDateRange(event, parsedStartDate, parsedEndDate))
                    .collect(Collectors.toList());
                results.addAll(mapEventsToDTO(filteredEvents, 0.0));
            }
        }

        // --- Sorting ---
        Comparator<SearchResultDTO> comparator;

        // Prioritize Pageable sort directions if provided
        if (pageable.getSort().isSorted()) {
            comparator = buildComparatorFromPageable(pageable.getSort());
        }
        // Fallback to explicit 'sortBy' parameter or default similarity if Pageable sort not provided
        else if ("date".equals(effectiveSort) && (fetchEvents || "event".equals(effectiveFilter))) {
            // Sort by date descending (Instant comparison), non-events or events without date last
            comparator = Comparator.comparing(
                (SearchResultDTO dto) -> dto.getType() == SearchResultType.EVENT ? parseInstantSafe(dto.getDate()) : null,
                Comparator.nullsLast(Comparator.reverseOrder())
            ).thenComparing(SearchResultDTO::getScore, Comparator.reverseOrder()); // Secondary sort by score
        } else {
            // Default to similarity score descending if no specific sort requested
            comparator = Comparator.comparing(SearchResultDTO::getScore, Comparator.reverseOrder());
        }

        // Apply sorting *before* pagination
        results.sort(comparator);

        // --- Manual Pagination ---
        int start = (int) pageable.getOffset();
        int end = Math.min((start + pageable.getPageSize()), results.size());

        List<SearchResultDTO> pageContent = Collections.emptyList();
        if (start <= end) {
            pageContent = results.subList(start, end);
        }

        log.debug(
            "Search completed, returning page {} of {} results (total {}).",
            pageable.getPageNumber(),
            pageContent.size(),
            results.size()
        );

        // Create and return Page object
        return new PageImpl<>(pageContent, pageable, results.size());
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
