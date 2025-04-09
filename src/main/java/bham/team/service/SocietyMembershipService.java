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
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class SocietyMembershipService {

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
            membership = existing.get();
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
}
