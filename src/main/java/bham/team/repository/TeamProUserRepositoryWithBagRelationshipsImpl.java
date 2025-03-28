package bham.team.repository;

import bham.team.domain.TeamProUser;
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
public class TeamProUserRepositoryWithBagRelationshipsImpl implements TeamProUserRepositoryWithBagRelationships {

    private static final String ID_PARAMETER = "id";
    private static final String TEAMPROUSERS_PARAMETER = "teamProUsers";

    @PersistenceContext
    private EntityManager entityManager;

    @Override
    public Optional<TeamProUser> fetchBagRelationships(Optional<TeamProUser> teamProUser) {
        return teamProUser.map(this::fetchFavoriteds);
    }

    @Override
    public Page<TeamProUser> fetchBagRelationships(Page<TeamProUser> teamProUsers) {
        return new PageImpl<>(
            fetchBagRelationships(teamProUsers.getContent()),
            teamProUsers.getPageable(),
            teamProUsers.getTotalElements()
        );
    }

    @Override
    public List<TeamProUser> fetchBagRelationships(List<TeamProUser> teamProUsers) {
        return Optional.of(teamProUsers).map(this::fetchFavoriteds).orElse(Collections.emptyList());
    }

    TeamProUser fetchFavoriteds(TeamProUser result) {
        return entityManager
            .createQuery(
                "select teamProUser from TeamProUser teamProUser left join fetch teamProUser.favoriteds where teamProUser.id = :id",

                TeamProUser.class
            )
            .setParameter(ID_PARAMETER, result.getId())
            .getSingleResult();
    }

    List<TeamProUser> fetchFavoriteds(List<TeamProUser> teamProUsers) {
        HashMap<Object, Integer> order = new HashMap<>();
        IntStream.range(0, teamProUsers.size()).forEach(index -> order.put(teamProUsers.get(index).getId(), index));
        List<TeamProUser> result = entityManager
            .createQuery(
                "select teamProUser from TeamProUser teamProUser left join fetch teamProUser.favoriteds where teamProUser in :teamProUsers",
                TeamProUser.class
            )
            .setParameter(TEAMPROUSERS_PARAMETER, teamProUsers)
            .getResultList();
        Collections.sort(result, (o1, o2) -> Integer.compare(order.get(o1.getId()), order.get(o2.getId())));
        return result;
    }
}
