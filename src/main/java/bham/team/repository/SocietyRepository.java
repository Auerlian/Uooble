package bham.team.repository;

import bham.team.domain.Society;
import java.util.List;
import java.util.Optional;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

/**
 * Main JPA repository for {@link Society}.
 * <p>
 * Extends {@code SocietyRepositoryWithBagRelationships} so the custom
 * fetch-bag code in {@code SocietyRepositoryWithBagRelationshipsImpl}
 * is picked up automatically.
 */
@Repository
public interface SocietyRepository extends JpaRepository<Society, Long>, SocietyRepositoryWithBagRelationships {
    /* ---------- EAGER-FETCH HELPERS ---------- */

    @Query(
        value = """
        select distinct s
        from Society s
        left join fetch s.tags
        left join fetch s.socialMediaProfiles
        """,
        countQuery = "select count(distinct s) from Society s"
    )
    Page<Society> findAllWithEagerRelationships(Pageable pageable);

    @Query(
        """
        select distinct s
        from Society s
        left join fetch s.tags
        left join fetch s.socialMediaProfiles
        """
    )
    List<Society> findAllWithEagerRelationships();

    @Query(
        """
        select s
        from Society s
        left join fetch s.tags
        left join fetch s.socialMediaProfiles
        where s.id = :id
        """
    )
    Optional<Society> findOneWithEagerRelationships(@Param("id") Long id);

    /* ---------- Other custom queries ---------- */

    @Query("select s from Society s where :tag member of s.tags")
    List<Society> findByTag(@Param("tag") String tag);

    boolean existsByTitleIgnoreCase(String title);
}
