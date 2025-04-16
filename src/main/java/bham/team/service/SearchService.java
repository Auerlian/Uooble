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
import java.time.ZoneOffset;
import java.time.format.DateTimeParseException;
import java.util.*;
import java.util.stream.Collectors;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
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
     * @param sortBy Optional sort criteria ("similarity", "date"). Defaults to "similarity".
     * @param tagIds Optional list of tag IDs for quiz-based society filtering.
     * @return A list of filtered and sorted search results.
     */
    public List<SearchResultDTO> performSearchQuery(String query, String filterType, String sortBy, List<Long> tagIds) {
        log.debug(
            "Performing search query with query: '{}', filterType: '{}', sortBy: '{}', tagIds: {}",
            query,
            filterType,
            sortBy,
            tagIds
        );

        String effectiveFilter = StringUtils.hasText(filterType) ? filterType.toLowerCase() : "all";
        String effectiveSort = StringUtils.hasText(sortBy) ? sortBy.toLowerCase() : "similarity";
        boolean isQuizSearch = !CollectionUtils.isEmpty(tagIds);
        boolean isTextSearch = StringUtils.hasText(query);

        List<SearchResultDTO> results = new ArrayList<>();

        // Determine which entities to fetch and score
        boolean fetchSocieties = "all".equals(effectiveFilter) || "society".equals(effectiveFilter);
        boolean fetchEvents = ("all".equals(effectiveFilter) || "event".equals(effectiveFilter)) && !isQuizSearch; // Quiz search doesn't apply to events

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
                results.addAll(calculateEventSimilarity(events, query));
            }
            // Apply threshold only for text search results
            results = results.stream().filter(r -> r.getScore() >= MIN_SIMILARITY_THRESHOLD).collect(Collectors.toList());
        } else {
            // No query, fetch all based on filter (score is 0.0)
            if (fetchSocieties) {
                results.addAll(mapSocietiesToDTO(societies, 0.0));
            }
            if (fetchEvents) {
                results.addAll(mapEventsToDTO(events, 0.0));
            }
        }

        // --- Sorting ---
        Comparator<SearchResultDTO> comparator;
        if ("date".equals(effectiveSort) && (fetchEvents || "event".equals(effectiveFilter))) {
            // Sort by date descending, non-events or events without date last
            comparator = Comparator.comparing(
                (SearchResultDTO dto) ->
                    dto.getType() == SearchResultType.EVENT && StringUtils.hasText(dto.getDate()) ? parseDateSafe(dto.getDate()) : null,
                Comparator.nullsLast(Comparator.reverseOrder()) // Puts non-events/null-dates last
            ).thenComparing(SearchResultDTO::getScore, Comparator.reverseOrder()); // Secondary sort by score
        } else {
            // Default to similarity score descending
            comparator = Comparator.comparing(SearchResultDTO::getScore, Comparator.reverseOrder());
        }

        results.sort(comparator);

        log.debug("Search completed, returning {} results.", results.size());
        return results;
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
            event.getDate() != null ? event.getDate().toString() : null, // Keep as String for DTO consistency
            event.getDuration(),
            event.getTicketPrice() != null ? event.getTicketPrice().toPlainString() : null
        );
    }

    private Instant parseDateSafe(String dateString) {
        if (dateString == null) {
            return null;
        }
        try {
            // Assuming the date string is in ISO_LOCAL_DATE format (e.g., "2023-10-27")
            // Adjust parsing logic if the format is different (e.g., ISO_INSTANT)
            return LocalDate.parse(dateString).atStartOfDay().toInstant(ZoneOffset.UTC);
        } catch (DateTimeParseException e) {
            log.warn("Could not parse date string for sorting: {}", dateString, e);
            return null; // Treat unparseable dates as null for sorting
        }
    }
}
