package bham.team.web.rest;

import bham.team.domain.UserPreferences;
import bham.team.repository.UserPreferencesRepository;
import bham.team.security.SecurityUtils;
import bham.team.service.RecommendationService;
import bham.team.service.dto.SocietyDTO;
import java.util.List;
import java.util.Optional;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/recommendations")
public class RecommendationResource {

    private final RecommendationService recommendationService;
    private final UserPreferencesRepository userPreferencesRepository;

    public RecommendationResource(RecommendationService recommendationService, UserPreferencesRepository userPreferencesRepository) {
        this.recommendationService = recommendationService;
        this.userPreferencesRepository = userPreferencesRepository;
    }

    @GetMapping("")
    public ResponseEntity<List<SocietyDTO>> getRecommendations() {
        String email = SecurityUtils.getCurrentUserLogin().orElseThrow();
        Optional<UserPreferences> prefsOpt = userPreferencesRepository.findByUser_Email(email);

        if (prefsOpt.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        List<SocietyDTO> recommendations = recommendationService.recommend(prefsOpt.orElseThrow());
        return ResponseEntity.ok(recommendations);
    }
}
