package bham.team.repository;

import bham.team.domain.Analytics;
import org.springframework.data.jpa.repository.*;
import org.springframework.stereotype.Repository;

/**
 * Spring Data JPA repository for the Analytics entity.
 */
@SuppressWarnings("unused")
@Repository
public interface AnalyticsRepository extends JpaRepository<Analytics, Long> {}
