package bham.team.repository;

import bham.team.domain.UserPreferences;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Optional;
import java.util.stream.IntStream;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;

/**
 * Utility repository to load bag relationships based on https://vladmihalcea.com/hibernate-multiplebagfetchexception/
 */
public class UserPreferencesRepositoryWithBagRelationshipsImpl implements UserPreferencesRepositoryWithBagRelationships {

    private static final String ID_PARAMETER = "id";
    private static final String USERPREFERENCES_PARAMETER = "userPreferences";

    @PersistenceContext
    private EntityManager entityManager;

    @Override
    public Optional<UserPreferences> fetchBagRelationships(Optional<UserPreferences> userPreferences) {
        return userPreferences.map(this::fetchTags).map(this::fetchEvents);
    }

    @Override
    public Page<UserPreferences> fetchBagRelationships(Page<UserPreferences> userPreferences) {
        return new PageImpl<>(
            fetchBagRelationships(userPreferences.getContent()),
            userPreferences.getPageable(),
            userPreferences.getTotalElements()
        );
    }

    @Override
    public List<UserPreferences> fetchBagRelationships(List<UserPreferences> userPreferences) {
        return Optional.of(userPreferences).map(this::fetchTags).map(this::fetchEvents).orElse(Collections.emptyList());
    }

    UserPreferences fetchTags(UserPreferences result) {
        return entityManager
            .createQuery(
                "select userPreferences from UserPreferences userPreferences left join fetch userPreferences.tags where userPreferences.id = :id",
                UserPreferences.class
            )
            .setParameter(ID_PARAMETER, result.getId())
            .getSingleResult();
    }

    List<UserPreferences> fetchTags(List<UserPreferences> userPreferences) {
        HashMap<Object, Integer> order = new HashMap<>();
        IntStream.range(0, userPreferences.size()).forEach(index -> order.put(userPreferences.get(index).getId(), index));
        List<UserPreferences> result = entityManager
            .createQuery(
                "select userPreferences from UserPreferences userPreferences left join fetch userPreferences.tags where userPreferences in :userPreferences",
                UserPreferences.class
            )
            .setParameter(USERPREFERENCES_PARAMETER, userPreferences)
            .getResultList();
        Collections.sort(result, (o1, o2) -> Integer.compare(order.get(o1.getId()), order.get(o2.getId())));
        return result;
    }

    UserPreferences fetchEvents(UserPreferences result) {
        return entityManager
            .createQuery(
                "select userPreferences from UserPreferences userPreferences left join fetch userPreferences.events where userPreferences.id = :id",
                UserPreferences.class
            )
            .setParameter(ID_PARAMETER, result.getId())
            .getSingleResult();
    }

    List<UserPreferences> fetchEvents(List<UserPreferences> userPreferences) {
        HashMap<Object, Integer> order = new HashMap<>();
        IntStream.range(0, userPreferences.size()).forEach(index -> order.put(userPreferences.get(index).getId(), index));
        List<UserPreferences> result = entityManager
            .createQuery(
                "select userPreferences from UserPreferences userPreferences left join fetch userPreferences.events where userPreferences in :userPreferences",
                UserPreferences.class
            )
            .setParameter(USERPREFERENCES_PARAMETER, userPreferences)
            .getResultList();
        Collections.sort(result, (o1, o2) -> Integer.compare(order.get(o1.getId()), order.get(o2.getId())));
        return result;
    }
}
