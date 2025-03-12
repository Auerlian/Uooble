package bham.team.repository;

import bham.team.domain.TeamAdmin;
import org.springframework.data.jpa.repository.*;
import org.springframework.stereotype.Repository;

/**
 * Spring Data JPA repository for the TeamAdmin entity.
 */
@SuppressWarnings("unused")
@Repository
public interface TeamAdminRepository extends JpaRepository<TeamAdmin, Long> {}
