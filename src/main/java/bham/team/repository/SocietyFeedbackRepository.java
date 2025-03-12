package bham.team.repository;

import bham.team.domain.SocietyFeedback;
import org.springframework.data.jpa.repository.*;
import org.springframework.stereotype.Repository;

/**
 * Spring Data JPA repository for the SocietyFeedback entity.
 */
@SuppressWarnings("unused")
@Repository
public interface SocietyFeedbackRepository extends JpaRepository<SocietyFeedback, Long> {}
