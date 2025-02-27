package bham.team.repository;

import bham.team.domain.SearchEngine;
import org.springframework.data.jpa.repository.*;
import org.springframework.stereotype.Repository;

/**
 * Spring Data JPA repository for the SearchEngine entity.
 */
@SuppressWarnings("unused")
@Repository
public interface SearchEngineRepository extends JpaRepository<SearchEngine, Long> {}
