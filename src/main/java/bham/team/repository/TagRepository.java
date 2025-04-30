package bham.team.repository;

import bham.team.domain.Tag;
import java.util.List;
import java.util.Optional;
import java.util.Set;
import org.springframework.data.jpa.repository.*;
import org.springframework.stereotype.Repository;

/**
 * Spring Data JPA repository for the Tag entity.
 */
@SuppressWarnings("unused")
@Repository
public interface TagRepository extends JpaRepository<Tag, Long> {
    List<Tag> findAllByOrderByQuestionAsc();
    Optional<Tag> findByLabelIgnoreCase(String label);
    boolean existsByLabelIgnoreCase(String label);
    Set<Tag> findByLabelIn(List<String> labels);
}
