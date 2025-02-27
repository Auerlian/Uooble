package bham.team.repository;

import bham.team.domain.Accessibility;
import org.springframework.data.jpa.repository.*;
import org.springframework.stereotype.Repository;

/**
 * Spring Data JPA repository for the Accessibility entity.
 */
@SuppressWarnings("unused")
@Repository
public interface AccessibilityRepository extends JpaRepository<Accessibility, Long> {}
