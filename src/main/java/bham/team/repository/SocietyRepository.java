package bham.team.repository;

import bham.team.domain.Society;
import bham.team.domain.Tag;
import java.util.List;
import java.util.Optional;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

/**
 * Main JPA repository for {@link Society}.
 * <p>
 * Extends {@code SocietyRepositoryWithBagRelationships} so we can
 * load to-many relationships in a second step and avoid pagination‐over‐fetch‐join issues.
 */
@Repository
public interface SocietyRepository
    extends JpaRepository<Society, Long>, SocietyRepositoryWithBagRelationships, JpaSpecificationExecutor<Society> {
    /**
     * Page through Societies (no collection fetch join here).
     * Then eagerly load tags & socialMediaProfiles in a second query.
     */
    default Page<Society> findAllWithEagerRelationships(Pageable pageable) {
        Page<Society> page = this.findAll(pageable); // simple paged query
        List<Society> content = fetchBagRelationships(page.getContent());
        return new PageImpl<>(content, pageable, page.getTotalElements());
    }

    /**
     * Load all Societies, then fetch to-many collections.
     */
    default List<Society> findAllWithEagerRelationships() {
        return fetchBagRelationships(this.findAll());
    }

    /**
     * Load one Society (by ID), then fetch to-many collections.
     */
    default Optional<Society> findOneWithEagerRelationships(Long id) {
        return fetchBagRelationships(this.findById(id));
    }

    /* ---------- Other custom queries ---------- */

    /**
     * Find societies by a Tag entity.
     */
    @Query("select s from Society s where :tag member of s.tags")
    List<Society> findByTag(@Param("tag") Tag tag);

    boolean existsByTitleIgnoreCase(String title);

    @Query(
        value = "SELECT s.* FROM society s " +
        "WHERE LOWER(COALESCE(s.title, '')) LIKE :pattern OR " +
        "LOWER(COALESCE(s.tagline, '')) LIKE :pattern OR " +
        "LOWER(REPLACE(COALESCE(s.description, ''), E'\\u00A0', ' ')) LIKE :pattern OR " +
        "LOWER(COALESCE(s.keywords, '')) LIKE :pattern",
        nativeQuery = true
    )
    List<Society> searchSocietiesNatively(@Param("pattern") String pattern);
}
