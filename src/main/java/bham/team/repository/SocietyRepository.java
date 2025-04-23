package bham.team.repository;

import bham.team.domain.Society;
import java.util.List;
import java.util.Optional;
import java.util.Set;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

/**
 * Spring Data JPA repository for the Society entity.
 *
 * When extending this class, extend SocietyRepositoryWithBagRelationships too.
 * For more information refer to https://github.com/jhipster/generator-jhipster/issues/17990.
 */
@Repository
public interface SocietyRepository extends SocietyRepositoryWithBagRelationships, JpaRepository<Society, Long> {
    default Optional<Society> findOneWithEagerRelationships(Long id) {
        return this.fetchBagRelationships(this.findById(id));
    }

    default List<Society> findAllWithEagerRelationships() {
        return this.fetchBagRelationships(this.findAll());
    }

    default Page<Society> findAllWithEagerRelationships(Pageable pageable) {
        return this.fetchBagRelationships(this.findAll(pageable));
    }

    @Query("SELECT s FROM Society s WHERE :tag MEMBER OF s.tags")
    List<Society> findByTag(@Param("tag") String tag);

    boolean existsByTitleIgnoreCase(String title);
}
