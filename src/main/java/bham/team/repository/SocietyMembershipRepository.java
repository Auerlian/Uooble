package bham.team.repository;

import bham.team.domain.SocietyMembership;
import org.springframework.data.jpa.repository.*;
import org.springframework.stereotype.Repository;

/**
 * Spring Data JPA repository for the SocietyMembership entity.
 */
@SuppressWarnings("unused")
@Repository
public interface SocietyMembershipRepository extends JpaRepository<SocietyMembership, Long> {}
