package bham.team.service;

import bham.team.domain.Event;
import bham.team.domain.Society;
import bham.team.domain.Tag;
import bham.team.repository.EventRepository;
import bham.team.repository.SocietyRepository;
import bham.team.service.dto.SearchResultDTO;
import bham.team.service.dto.SearchResultDTO.SearchResultType;
import bham.team.service.util.SimilarityUtil;
import java.util.*;
import java.util.stream.Collectors;
import org.springframework.stereotype.Service;

@Service
public class SearchService {

    private final SocietyRepository societyRepository;
    private final EventRepository eventRepository;

    public SearchService(SocietyRepository societyRepository, EventRepository eventRepository) {
        this.societyRepository = societyRepository;
        this.eventRepository = eventRepository;
    }

    public List<SearchResultDTO> search(String query) {
        List<SearchResultDTO> results = new ArrayList<>();

        // === Search Societies ===
        Map<String, Double> weights = Map.of("title", 0.4, "tagline", 0.15, "description", 0.15, "keywords", 0.1, "tags", 0.2);

        for (Society society : societyRepository.findAll()) {
            double score = 0.0;

            score += weights.get("title") * SimilarityUtil.tokenToTokenSimilarity(query, society.getTitle());
            score += weights.get("tagline") * SimilarityUtil.tokenToTokenSimilarity(query, society.getTagline());
            score += weights.get("description") * SimilarityUtil.tokenToTokenSimilarity(query, society.getDescription());
            score += weights.get("keywords") * SimilarityUtil.tokenToTokenSimilarity(query, society.getKeywords());

            if (society.getTags() != null) {
                String combinedTags = society.getTags().stream().map(Tag::getLabel).collect(Collectors.joining(" "));
                score += weights.get("tags") * SimilarityUtil.tokenToTokenSimilarity(query, combinedTags);
            }

            results.add(
                new SearchResultDTO(
                    SearchResultType.SOCIETY,
                    society.getId(),
                    society.getTitle(),
                    society.getTagline(), // subtitle
                    score,
                    society.getLogo(),
                    society.getLogoContentType(),
                    null, // societyId (not relevant for SOCIETY result)
                    null, // societyTitle (same)
                    null, // date
                    null, // duration
                    null // price
                )
            );
        }

        // === Search Events ===
        Map<String, Double> eventWeights = Map.of("title", 0.5, "description", 0.3, "location", 0.2);

        for (Event event : eventRepository.findAll()) {
            double score = 0.0;

            score += eventWeights.get("title") * SimilarityUtil.tokenToTokenSimilarity(query, event.getTitle());
            score += eventWeights.get("description") * SimilarityUtil.tokenToTokenSimilarity(query, event.getDescription());
            score += eventWeights.get("location") * SimilarityUtil.tokenToTokenSimilarity(query, event.getLocation());

            if (score > 0.1) {
                results.add(
                    new SearchResultDTO(
                        SearchResultType.EVENT,
                        event.getId(),
                        event.getTitle(),
                        event.getLocation(),
                        score,
                        event.getEventPoster(),
                        event.getEventPosterContentType(),
                        event.getSociety() != null ? event.getSociety().getId() : null,
                        event.getSociety() != null ? event.getSociety().getTitle() : null,
                        event.getDate() != null ? event.getDate().toString() : null,
                        event.getDuration(),
                        event.getTicketPrice() != null ? event.getTicketPrice().toPlainString() : null
                    )
                );
            }
        }

        // === Sort all results by score descending ===
        results.sort((a, b) -> Double.compare(b.getScore(), a.getScore()));
        return results;
    }

    public List<SearchResultDTO> searchByQuizTags(List<Long> tagIds) {
        List<Society> societies = societyRepository.findAll();
        Set<Long> tagIdSet = new HashSet<>(tagIds);
        int totalTags = tagIds.size() > 0 ? tagIds.size() : 1;

        List<SearchResultDTO> results = new ArrayList<>();

        for (Society society : societies) {
            long matchCount = 0;

            if (society.getTags() != null) {
                matchCount = society.getTags().stream().map(Tag::getId).filter(Objects::nonNull).filter(tagIdSet::contains).count();
            }

            double score = matchCount / (double) totalTags;

            results.add(
                new SearchResultDTO(
                    SearchResultType.SOCIETY,
                    society.getId(),
                    society.getTitle(),
                    society.getTagline(),
                    score,
                    society.getLogo(),
                    society.getLogoContentType(),
                    null,
                    null,
                    null,
                    null,
                    null
                )
            );
        }

        results.sort((a, b) -> Double.compare(b.getScore(), a.getScore()));
        return results;
    }

    public List<SearchResultDTO> getAllAsSearchResults() {
        return societyRepository
            .findAll()
            .stream()
            .map(society ->
                new SearchResultDTO(
                    SearchResultType.SOCIETY,
                    society.getId(),
                    society.getTitle(),
                    society.getTagline(),
                    0.0,
                    society.getLogo(),
                    society.getLogoContentType(),
                    null,
                    null,
                    null,
                    null,
                    null
                )
            )
            .collect(Collectors.toList());
    }

    public List<SearchResultDTO> getAllEventsAsSearchResults() {
        return eventRepository
            .findAll()
            .stream()
            .map(event ->
                new SearchResultDTO(
                    SearchResultType.EVENT,
                    event.getId(),
                    event.getTitle(),
                    event.getLocation(), // subtitle
                    0.0, // default score for unsorted results
                    event.getEventPoster(),
                    event.getEventPosterContentType(),
                    event.getSociety() != null ? event.getSociety().getId() : null,
                    event.getSociety() != null ? event.getSociety().getTitle() : null,
                    event.getDate() != null ? event.getDate().toString() : null,
                    event.getDuration(),
                    event.getTicketPrice() != null ? event.getTicketPrice().toPlainString() : null
                )
            )
            .collect(Collectors.toList());
    }
}
