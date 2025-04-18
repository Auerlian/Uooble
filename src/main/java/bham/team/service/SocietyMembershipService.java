package bham.team.service;

import bham.team.domain.Society;
import bham.team.domain.SocietyMembership;
import bham.team.domain.TeamProUser;
import bham.team.domain.enumeration.UserSocietyAuthorityType;
import bham.team.repository.SocietyMembershipRepository;
import bham.team.repository.SocietyRepository;
import bham.team.repository.TeamProUserRepository;
import bham.team.security.SecurityUtils;
import java.time.Instant;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class SocietyMembershipService {

    private final Logger log = LoggerFactory.getLogger(SocietyMembershipService.class);

    private final SocietyMembershipRepository societyMembershipRepository;
    private final TeamProUserRepository teamProUserRepository;
    private final SocietyRepository societyRepository;

    public SocietyMembershipService(
        SocietyMembershipRepository societyMembershipRepository,
        TeamProUserRepository teamProUserRepository,
        SocietyRepository societyRepository
    ) {
        this.societyMembershipRepository = societyMembershipRepository;
        this.teamProUserRepository = teamProUserRepository;
        this.societyRepository = societyRepository;
    }

    private TeamProUser getCurrentUser() {
        String login = SecurityUtils.getCurrentUserLogin().orElseThrow();
        return teamProUserRepository.findByUsername(login).orElseThrow();
    }

    public Optional<SocietyMembership> getCurrentUserMembership(Long societyId) {
        TeamProUser currentUser = getCurrentUser();
        return societyMembershipRepository.findByUserIdAndSocietyId(currentUser.getId(), societyId);
    }

    public Optional<SocietyMembership> getMembershipForCurrentUser(Long societyId) {
        String login = SecurityUtils.getCurrentUserLogin().orElseThrow(() -> new IllegalStateException("Current user not logged in"));
        Long userId = teamProUserRepository.findByUsername(login).orElseThrow(() -> new IllegalStateException("User not found")).getId();
        return societyMembershipRepository.findByUser_IdAndSociety_Id(userId, societyId);
    }

    public SocietyMembership toggleMembershipForCurrentUser(Long societyId) {
        TeamProUser currentUser = getCurrentUser();
        Society society = societyRepository.findById(societyId).orElseThrow();

        Optional<SocietyMembership> existing = societyMembershipRepository.findByUserIdAndSocietyId(currentUser.getId(), societyId);

        SocietyMembership membership;
        if (existing.isPresent()) {
            membership = existing.orElseThrow();
            membership.setMembership(!membership.getMembership());
        } else {
            membership = new SocietyMembership();
            membership.setUser(currentUser);
            membership.setSociety(society);
            membership.setJoiningTime(Instant.now());
            membership.setMembership(true);
            membership.setSocietyrank(UserSocietyAuthorityType.NORMAL);
        }

        membership = societyMembershipRepository.save(membership);

        // 👇👇 加这一行，强制加载 society 的 logo 和 title 字段，防止 lazy fetch 导致前端获取不到
        membership.getSociety().getLogo();
        membership.getSociety().getLogoContentType();
        membership.getSociety().getTitle();

        return membership;
    }

    // --- Methods for Admin Management ---

    /**
     * Retrieves a list of users who are administrators for a given society.
     *
     * @param societyId The ID of the society.
     * @return A list of TeamProUser entities who are admins.
     */
    public List<TeamProUser> getAdminsForSociety(Long societyId) {
        log.debug("Request to get admins for society ID: {}", societyId);
        List<SocietyMembership> adminMemberships = societyMembershipRepository.findBySociety_IdAndSocietyrank(
            societyId,
            UserSocietyAuthorityType.ADMIN
        );
        return adminMemberships.stream().map(SocietyMembership::getUser).collect(Collectors.toList());
    }

    /**
     * Grants administrator privileges to a user for a specific society.
     * If the user is already a member, their rank is updated. If not, a new membership is created.
     *
     * @param societyId The ID of the society.
     * @param userId The ID of the user to grant admin rights.
     * @return The updated or new SocietyMembership.
     * @throws RuntimeException if the society or user is not found.
     */
    public SocietyMembership addAdminForSociety(Long societyId, Long userId) {
        log.debug("Request to add user ID {} as admin for society ID {}", userId, societyId);
        TeamProUser user = teamProUserRepository
            .findById(userId)
            .orElseThrow(() -> new RuntimeException("User not found with ID: " + userId));
        Society society = societyRepository
            .findById(societyId)
            .orElseThrow(() -> new RuntimeException("Society not found with ID: " + societyId));

        SocietyMembership membership = societyMembershipRepository
            .findByUserIdAndSocietyId(userId, societyId)
            .orElseGet(() -> {
                SocietyMembership newMembership = new SocietyMembership();
                newMembership.setUser(user);
                newMembership.setSociety(society);
                newMembership.setJoiningTime(Instant.now());
                newMembership.setMembership(true); // Assume becoming admin means they are a member
                return newMembership;
            });

        membership.setSocietyrank(UserSocietyAuthorityType.ADMIN);
        return societyMembershipRepository.save(membership);
    }

    /**
     * Revokes administrator privileges from a user for a specific society.
     * Sets the user's rank back to NORMAL. Does nothing if the user is not found or not a member.
     *
     * @param societyId The ID of the society.
     * @param userId The ID of the user whose admin rights are to be revoked.
     * @return The updated SocietyMembership.
     * @throws RuntimeException if the society or user is not found, or if the membership doesn't exist.
     */
    public SocietyMembership removeAdminForSociety(Long societyId, Long userId) {
        log.debug("Request to remove admin rights for user ID {} from society ID {}", userId, societyId);
        // Ensure user and society exist (optional, depends on desired strictness)
        teamProUserRepository.findById(userId).orElseThrow(() -> new RuntimeException("User not found with ID: " + userId));
        societyRepository.findById(societyId).orElseThrow(() -> new RuntimeException("Society not found with ID: " + societyId));

        SocietyMembership membership = societyMembershipRepository
            .findByUserIdAndSocietyId(userId, societyId)
            .orElseThrow(() -> new RuntimeException("Membership not found for User ID " + userId + " and Society ID " + societyId));

        // Only change rank if they are currently an ADMIN (or OWNER, depending on rules)
        if (membership.getSocietyrank() == UserSocietyAuthorityType.ADMIN) { // Or check for OWNER too?
            membership.setSocietyrank(UserSocietyAuthorityType.NORMAL);
            return societyMembershipRepository.save(membership);
        } else {
            log.warn("User ID {} is not an admin for society ID {}. No action taken.", userId, societyId);
            // Return the existing membership without modification
            return membership;
        }
    }
}
