package bham.team.repository;

import bham.team.domain.Society;
import java.util.List;
import java.util.Optional;
import java.util.Set;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface SocietyRepository extends SocietyRepositoryWithBagRelationships, JpaRepository<Society, Long> {
    default List<Society> findAllWithEagerRelationships() {
        return this.fetchBagRelationships(this.findAll());
    }

    @Query("SELECT s FROM Society s WHERE :tag MEMBER OF s.tags")
    List<Society> findByTag(@Param("tag") String tag);

    @EntityGraph(attributePaths = "socialMediaProfiles")
    Page<Society> findAllWithEagerRelationships(Pageable pageable);

    @EntityGraph(attributePaths = "socialMediaProfiles")
    Optional<Society> findOneWithEagerRelationships(Long id);

    boolean existsByTitleIgnoreCase(String title);
}
