package bham.team.repository;

import bham.team.domain.Event;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

/**
 * Spring Data JPA repository for the Event entity.
 */
@SuppressWarnings("unused")
@Repository
public interface EventRepository extends JpaRepository<Event, Long>, JpaSpecificationExecutor<Event> {
    @Query("Select e from Event e left join fetch e.society where e.id = :id")
    Optional<Event> findOneWithSociety(@Param("id") Long id);

    List<Event> findBySocietyId(Long societyId);
}
