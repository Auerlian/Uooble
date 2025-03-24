package bham.team.service;

import bham.team.domain.Society;
import bham.team.domain.Tag;
import bham.team.domain.UserPreferences;
import bham.team.repository.SocietyRepository;
import bham.team.repository.UserPreferencesRepository;
import bham.team.service.dto.SocietyDTO;
import bham.team.service.util.SimilarityUtil;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.StringJoiner;
import java.util.stream.Collectors;
import org.springframework.data.util.Pair;
import org.springframework.stereotype.Service;

@Service
public class RecommendationService {

    private final SocietyRepository societyRepository;
    private final UserPreferencesRepository userPreferencesRepository;

    public RecommendationService(UserPreferencesRepository userPreferencesRepository, SocietyRepository societyRepository) {
        this.societyRepository = societyRepository;
        this.userPreferencesRepository = userPreferencesRepository;
    }

    public List<SocietyDTO> recommend(UserPreferences prefs) {
        if (prefs == null) return Collections.emptyList();

        String query = buildQueryFromPreferences(prefs);

        List<Society> societies = societyRepository.findAll();

        // 权重设定（可根据实际需求微调）
        Map<String, Double> weights = Map.of("title", 0.4, "tagline", 0.25, "description", 0.15, "tags", 0.2);

        List<Pair<Society, Double>> scored = new ArrayList<>();

        for (Society society : societies) {
            double score = 0.0;

            score += weights.get("title") * SimilarityUtil.tokenToTokenSimilarity(query, society.getTitle());
            score += weights.get("tagline") * SimilarityUtil.tokenToTokenSimilarity(query, society.getTagline());
            score += weights.get("description") * SimilarityUtil.tokenToTokenSimilarity(query, society.getDescription());

            if (society.getTags() != null) {
                String combinedTags = society.getTags().stream().map(Tag::getLabel).collect(Collectors.joining(" "));
                score += weights.get("tags") * SimilarityUtil.tokenToTokenSimilarity(query, combinedTags);
            }

            if (score > 0.1) { // 设置一个最小相关度阈值
                scored.add(Pair.of(society, score));
            }
        }

        // 排序，得分高的排前面
        List<Society> topMatches = scored
            .stream()
            .sorted((a, b) -> Double.compare(b.getSecond(), a.getSecond()))
            .limit(5)
            .map(Pair::getFirst)
            .collect(Collectors.toList());

        return topMatches.stream().map(SocietyDTO::new).collect(Collectors.toList());
    }

    private String buildQueryFromPreferences(UserPreferences prefs) {
        StringJoiner joiner = new StringJoiner(" ");

        if (prefs.getPreferredCategories() != null) joiner.add(prefs.getPreferredCategories());
        if (prefs.getEventPreference() != null) joiner.add(prefs.getEventPreference());
        if (prefs.getSelectionFactors() != null) joiner.add(prefs.getSelectionFactors());
        if (prefs.getAvailableDays() != null) joiner.add(prefs.getAvailableDays());

        return joiner.toString();
    }

    public List<SocietyDTO> getRecommendationsForLatestUser() {
        Optional<UserPreferences> latest = userPreferencesRepository
            .findAll()
            .stream()
            .max(Comparator.comparing(UserPreferences::getCreatedAt));

        return latest.map(this::recommend).orElse(Collections.emptyList());
    }
}
