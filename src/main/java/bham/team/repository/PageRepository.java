package bham.team.repository;

import bham.team.domain.Page;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.*;
import org.springframework.stereotype.Repository;

/**
 * Spring Data JPA repository for the Page entity.
 */
@SuppressWarnings("unused")
@Repository
public interface PageRepository extends JpaRepository<Page, Long> {
    Optional<Page> findByPageURL(String pageURL);
    List<Page> findBySocietyId(Long societyId);
}
