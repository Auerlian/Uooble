package bham.team.service;

import bham.team.domain.Society;
import bham.team.domain.Tag;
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

    public SearchService(SocietyRepository societyRepository) {
        this.societyRepository = societyRepository;
    }

    public List<SearchResultDTO> search(String query) {
        List<Society> societies = societyRepository.findAll();

        Map<String, Double> weights = Map.of("title", 0.4, "tagline", 0.15, "description", 0.15, "keywords", 0.1, "tags", 0.2);

        List<SearchResultDTO> results = new ArrayList<>();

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

            if (score > 0.1) {
                results.add(
                    new SearchResultDTO(
                        SearchResultType.SOCIETY,
                        society.getId(),
                        society.getTitle(),
                        society.getTagline(), // subtitle
                        null, // description (not used for society)
                        score,
                        society.getLogo(),
                        society.getLogoContentType(),
                        null, // societyId (not used here)
                        null, // societyTitle (not used here)
                        null // date
                    )
                );
            }
        }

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
                    null,
                    score,
                    society.getLogo(),
                    society.getLogoContentType(),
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
                    null,
                    0.0,
                    society.getLogo(),
                    society.getLogoContentType(),
                    null,
                    null,
                    null
                )
            )
            .collect(Collectors.toList());
    }
}
