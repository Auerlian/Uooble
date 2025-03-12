package bham.team.repository;

import bham.team.domain.TeamProUser;
import org.springframework.data.jpa.repository.*;
import org.springframework.stereotype.Repository;

/**
 * Spring Data JPA repository for the TeamProUser entity.
 */
@SuppressWarnings("unused")
@Repository
public interface TeamProUserRepository extends JpaRepository<TeamProUser, Long> {}
