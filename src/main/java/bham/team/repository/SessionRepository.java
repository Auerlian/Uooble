package bham.team.repository;

import bham.team.domain.Page;
import bham.team.domain.Session;
import java.util.List;
import org.springframework.data.jpa.repository.*;
import org.springframework.stereotype.Repository;

/**
 * Spring Data JPA repository for the Session entity.
 */
@SuppressWarnings("unused")
@Repository
public interface SessionRepository extends JpaRepository<Session, Long> {
    List<Session> findAllByPageIn(List<Page> pages);
}
