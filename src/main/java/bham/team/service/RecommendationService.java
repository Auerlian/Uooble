package bham.team.service;

import bham.team.domain.Society;
import bham.team.domain.UserPreferences;
import bham.team.repository.SocietyRepository;
import bham.team.repository.UserPreferencesRepository;
import bham.team.service.dto.SocietyDTO;
import java.util.Arrays;
import java.util.Collections;
import java.util.Comparator;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;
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
        if (prefs.getPreferredCategories() == null && prefs.getEventPreference() == null) {
            return Collections.emptyList();
        }

        String[] preferredCategories = prefs.getPreferredCategories() != null ? prefs.getPreferredCategories().split(",") : new String[0];
        String[] preferredEvents = prefs.getEventPreference() != null ? prefs.getEventPreference().split(",") : new String[0];

        List<Society> allSocieties = societyRepository.findAll();

        List<Society> matched = allSocieties
            .stream()
            .filter(
                society ->
                    Arrays.stream(preferredCategories).anyMatch(cat -> society.getTags().contains(cat)) ||
                    Arrays.stream(preferredEvents).anyMatch(evt -> society.getTags().contains(evt))
            )
            .limit(5)
            .collect(Collectors.toList());

        return matched.stream().map(SocietyDTO::new).toList();
    }

    public List<SocietyDTO> getRecommendationsForLatestUser() {
        Optional<UserPreferences> latest = userPreferencesRepository
            .findAll()
            .stream()
            .max(Comparator.comparing(UserPreferences::getCreatedAt));

        return latest.map(this::recommend).orElse(Collections.emptyList());
    }
}
