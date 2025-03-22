package bham.team.service;

import bham.team.domain.Society;
import bham.team.domain.UserPreferences;
import bham.team.repository.SocietyRepository;
import bham.team.repository.UserPreferencesRepository;
import java.util.Arrays;
import java.util.Collections;
import java.util.Comparator;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;
import org.springframework.stereotype.Service;

@Service
public class RecommendationService {

    private final UserPreferencesRepository userPreferencesRepository;
    private final SocietyRepository societyRepository;

    public RecommendationService(UserPreferencesRepository userPreferencesRepository, SocietyRepository societyRepository) {
        this.userPreferencesRepository = userPreferencesRepository;
        this.societyRepository = societyRepository;
    }

    public List<Society> getRecommendationsForLatestUser() {
        Optional<UserPreferences> latest = userPreferencesRepository
            .findAll()
            .stream()
            .max(Comparator.comparing(UserPreferences::getCreatedAt));

        if (latest.isEmpty()) {
            return Collections.emptyList();
        }

        UserPreferences prefs = latest.get();
        String[] preferredCategories = prefs.getPreferredCategories().split(",");
        String[] preferredEvents = prefs.getEventPreference().split(",");

        return societyRepository
            .findAll()
            .stream()
            .filter(
                society ->
                    Arrays.stream(preferredCategories).anyMatch(cat -> society.getTags().contains(cat)) ||
                    Arrays.stream(preferredEvents).anyMatch(evt -> society.getTags().contains(evt))
            )
            .limit(5)
            .collect(Collectors.toList());
    }
}
