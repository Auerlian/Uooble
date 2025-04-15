package bham.team.service;

import bham.team.domain.Society;
import bham.team.domain.TeamProUser;
import bham.team.repository.SocietyRepository;
import bham.team.repository.TeamProUserRepository;
import java.util.Optional;
import java.util.Set;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class TeamProUserService {

    private final TeamProUserRepository teamProUserRepository;
    private final SocietyRepository societyRepository;

    public TeamProUserService(TeamProUserRepository teamProUserRepository, SocietyRepository societyRepository) {
        this.teamProUserRepository = teamProUserRepository;
        this.societyRepository = societyRepository;
    }

    public void addFavorite(Long userId, Long societyId) {
        Optional<TeamProUser> userOpt = teamProUserRepository.findById(userId);
        Optional<Society> societyOpt = societyRepository.findById(societyId);
        if (userOpt.isPresent() && societyOpt.isPresent()) {
            TeamProUser user = userOpt.orElseThrow();
            Society society = societyOpt.orElseThrow();
            user.getFavorites().add(society);
            teamProUserRepository.save(user);
        }
    }

    public void removeFavorite(Long userId, Long societyId) {
        Optional<TeamProUser> userOpt = teamProUserRepository.findById(userId);
        Optional<Society> societyOpt = societyRepository.findById(societyId);
        if (userOpt.isPresent() && societyOpt.isPresent()) {
            TeamProUser user = userOpt.orElseThrow();
            Society society = societyOpt.orElseThrow();
            user.getFavorites().remove(society);
            teamProUserRepository.save(user);
        }
    }

    public Optional<Set<Society>> getFavorites(Long userId) {
        return teamProUserRepository.findById(userId).map(TeamProUser::getFavorites);
    }
}
