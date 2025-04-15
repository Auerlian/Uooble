package bham.team.repository;

import bham.team.domain.SocietyMembership;
import bham.team.domain.enumeration.UserSocietyAuthorityType;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.*;
import org.springframework.stereotype.Repository;

/**
 * Spring Data JPA repository for the SocietyMembership entity.
 */
// @SuppressWarnings("unused")
@Repository
public interface SocietyMembershipRepository extends JpaRepository<SocietyMembership, Long> {
    Optional<SocietyMembership> findByUserIdAndSocietyId(Long userId, Long societyId);
    Optional<SocietyMembership> findByUser_IdAndSociety_Id(Long userId, Long societyId);

    List<SocietyMembership> findByUserId(Long userId); // 查询某用户所有社团
    List<SocietyMembership> findBySocietyId(Long societyId); // 查询某社团所有用户

    // Find memberships for a specific society with a specific rank
    List<SocietyMembership> findBySociety_IdAndSocietyrank(Long societyId, UserSocietyAuthorityType rank);
}
