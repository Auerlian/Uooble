package bham.team.service;

import bham.team.domain.SocietyMembership;
import bham.team.domain.TeamProUser;
import bham.team.domain.User;
import bham.team.domain.enumeration.UserSocietyAuthorityType;
import bham.team.repository.SocietyMembershipRepository;
import bham.team.repository.TeamProUserRepository;
import bham.team.repository.UserRepository;
import bham.team.security.SecurityUtils;
import java.util.Optional;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Service class for handling custom security checks related to societies.
 */
@Service("societySecurityService") // Bean name for use in SpEL
@Transactional(readOnly = true)
public class SocietySecurityService {

    private final Logger log = LoggerFactory.getLogger(SocietySecurityService.class);

    private final UserRepository userRepository; // Need to check system ROLE_ADMIN
    private final TeamProUserRepository teamProUserRepository;
    private final SocietyMembershipRepository societyMembershipRepository;

    public SocietySecurityService(
        UserRepository userRepository,
        TeamProUserRepository teamProUserRepository,
        SocietyMembershipRepository societyMembershipRepository
    ) {
        this.userRepository = userRepository;
        this.teamProUserRepository = teamProUserRepository;
        this.societyMembershipRepository = societyMembershipRepository;
    }

    /**
     * Checks if the current authenticated user is an Admin or Owner of the specified society.
     *
     * @param societyId The ID of the society to check against.
     * @return true if the user has ADMIN or OWNER rank for the society, false otherwise.
     */
    public boolean isSocietyAdminOrOwner(Long societyId) {
        Optional<String> currentUserLoginOpt = SecurityUtils.getCurrentUserLogin();
        if (currentUserLoginOpt.isEmpty()) {
            log.warn("Cannot check society admin/owner status for anonymous user.");
            return false;
        }
        String login = currentUserLoginOpt.get(); // Safe due to isPresent check implied by isEmpty

        // Find the corresponding TeamProUser
        Optional<TeamProUser> teamProUserOpt = teamProUserRepository.findBySysuser_Login(login); // Assuming findBySysuser_Login exists or can be added
        if (teamProUserOpt.isEmpty()) {
            log.warn("TeamProUser not found for login: {}", login);
            // Or potentially check if they are a system admin even without a TeamProUser profile? Depends on requirements.
            return false;
        }
        Long userId = teamProUserOpt.orElseThrow(() -> new RuntimeException("TeamProUser not found for login: " + login)).getId();

        // Find the user's membership for this society
        Optional<SocietyMembership> membershipOpt = societyMembershipRepository.findByUser_IdAndSociety_Id(userId, societyId);

        if (membershipOpt.isEmpty()) {
            log.debug("User {} is not a member of society {}", login, societyId);
            return false;
        }

        SocietyMembership membership = membershipOpt.orElseThrow(() ->
            new RuntimeException("Membership not found for user " + userId + " in society " + societyId)
        );
        UserSocietyAuthorityType rank = membership.getSocietyrank();

        boolean isAdminOrOwner = rank == UserSocietyAuthorityType.ADMIN || rank == UserSocietyAuthorityType.OWNER;
        log.debug("User {} has rank {} for society {}. Admin/Owner check result: {}", login, rank, societyId, isAdminOrOwner);
        return isAdminOrOwner;
    }

    // Helper method to check if the current user is a system admin (ROLE_ADMIN)
    // Note: This could also be done directly in @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    public boolean isCurrentUserSystemAdmin() {
        return SecurityUtils.hasCurrentUserThisAuthority(bham.team.security.AuthoritiesConstants.ADMIN);
    }
}
