package bham.team.repository;

import bham.team.domain.UserPreferences;
import java.util.List;
import java.util.Optional;
import org.springframework.data.domain.Page;

public interface UserPreferencesRepositoryWithBagRelationships {
    Optional<UserPreferences> fetchBagRelationships(Optional<UserPreferences> userPreferences);

    List<UserPreferences> fetchBagRelationships(List<UserPreferences> userPreferences);

    Page<UserPreferences> fetchBagRelationships(Page<UserPreferences> userPreferences);
}
