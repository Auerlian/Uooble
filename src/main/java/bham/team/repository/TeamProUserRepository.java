package bham.team.repository;

import bham.team.domain.TeamProUser;
import java.util.Optional;
import org.springframework.data.jpa.repository.*;
import org.springframework.stereotype.Repository;

/**
 * Spring Data JPA repository for the TeamProUser entity.
 */
@Repository
public interface TeamProUserRepository extends JpaRepository<TeamProUser, Long> {
    Optional<TeamProUser> findByUserID(String userID);
}
