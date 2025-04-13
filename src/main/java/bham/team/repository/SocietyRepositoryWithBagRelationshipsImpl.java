package bham.team.repository;

import bham.team.domain.Society;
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
public class SocietyRepositoryWithBagRelationshipsImpl implements SocietyRepositoryWithBagRelationships {

    private static final String ID_PARAMETER = "id";
    private static final String SOCIETIES_PARAMETER = "societies";

    @PersistenceContext
    private EntityManager entityManager;

    @Override
    public Optional<Society> fetchBagRelationships(Optional<Society> society) {
        return society.map(this::fetchTags);
    }

    @Override
    public Page<Society> fetchBagRelationships(Page<Society> societies) {
        return new PageImpl<>(fetchBagRelationships(societies.getContent()), societies.getPageable(), societies.getTotalElements());
    }

    @Override
    public List<Society> fetchBagRelationships(List<Society> societies) {
        return Optional.of(societies).map(this::fetchTags).orElse(Collections.emptyList());
    }

    Society fetchTags(Society result) {
        return entityManager
            .createQuery(
                "select distinct society from Society society " +
                "left join fetch society.tags " +
                "left join fetch society.socialMediaProfiles " +
                "where society.id = :id",
                Society.class
            )
            .setParameter(ID_PARAMETER, result.getId())
            .getSingleResult();
    }

    List<Society> fetchTags(List<Society> societies) {
        HashMap<Object, Integer> order = new HashMap<>();
        IntStream.range(0, societies.size()).forEach(index -> order.put(societies.get(index).getId(), index));
        List<Society> result = entityManager
            .createQuery(
                "select distinct society from Society society " +
                "left join fetch society.tags " +
                "left join fetch society.socialMediaProfiles " +
                "where society in :societies",
                Society.class
            )
            .setParameter(SOCIETIES_PARAMETER, societies)
            .getResultList();
        Collections.sort(result, (o1, o2) -> Integer.compare(order.get(o1.getId()), order.get(o2.getId())));
        return result;
    }
}
