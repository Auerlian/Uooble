package bham.team.service;

import bham.team.domain.Society;
import bham.team.domain.Tag;
import bham.team.repository.SocietyRepository;
import bham.team.service.dto.SocietySearchResultDTO;
import bham.team.service.util.SimilarityUtil;
import java.util.*;
import java.util.stream.Collectors;
import org.springframework.stereotype.Service;

@Service
public class SocietySearchService {

    private final SocietyRepository societyRepository;

    public SocietySearchService(SocietyRepository societyRepository) {
        this.societyRepository = societyRepository;
    }

    public List<SocietySearchResultDTO> search(String query) {
        List<Society> societies = societyRepository.findAll();

        Map<String, Double> weights = Map.of("title", 0.4, "tagline", 0.15, "description", 0.15, "keywords", 0.1, "tags", 0.2);

        List<SocietySearchResultDTO> results = new ArrayList<>();

        for (Society society : societies) {
            double score = 0.0;

            score += weights.get("title") * SimilarityUtil.tokenToTokenSimilarity(query, society.getTitle());
            score += weights.get("tagline") * SimilarityUtil.tokenToTokenSimilarity(query, society.getTagline());
            score += weights.get("description") * SimilarityUtil.tokenToTokenSimilarity(query, society.getDescription());
            score += weights.get("keywords") * SimilarityUtil.tokenToTokenSimilarity(query, society.getKeywords());

            if (society.getTags() != null) {
                String combinedTags = society.getTags().stream().map(Tag::getLabel).collect(Collectors.joining(" "));
                score += weights.get("tags") * SimilarityUtil.tokenToTokenSimilarity(query, combinedTags);
            }

            if (score > 0.1) { // minimum relevance threshold
                results.add(
                    new SocietySearchResultDTO(
                        society.getId(),
                        society.getTitle(),
                        society.getTagline(),
                        score,
                        society.getLogo(),
                        society.getLogoContentType()
                    )
                );
            }
        }

        results.sort((a, b) -> Double.compare(b.getScore(), a.getScore()));
        return results;
    }

    public List<SocietySearchResultDTO> searchByQuizTags(List<Long> tagIds) {
        List<Society> societies = societyRepository.findAll();
        Set<Long> tagIdSet = new HashSet<>(tagIds); // faster lookup
        int totalTags = tagIds.size() > 0 ? tagIds.size() : 1; // avoid division by zero

        List<SocietySearchResultDTO> results = new ArrayList<>();

        for (Society society : societies) {
            long matchCount = 0;

            if (society.getTags() != null) {
                matchCount = society.getTags().stream().map(Tag::getId).filter(Objects::nonNull).filter(tagIdSet::contains).count();
            }

            double score = matchCount / (double) totalTags; // Normalised score ∈ [0,1]

            results.add(
                new SocietySearchResultDTO(
                    society.getId(),
                    society.getTitle(),
                    society.getTagline(),
                    score,
                    society.getLogo(),
                    society.getLogoContentType()
                )
            );
        }

        results.sort((a, b) -> Double.compare(b.getScore(), a.getScore())); // highest match score first
        return results;
    }
}
