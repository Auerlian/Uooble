package bham.team.repository;

import bham.team.domain.TeamProUser;
import java.util.List;
import java.util.Optional;
import org.springframework.data.domain.Page;

public interface TeamProUserRepositoryWithBagRelationships {
    Optional<TeamProUser> fetchBagRelationships(Optional<TeamProUser> teamProUser);

    List<TeamProUser> fetchBagRelationships(List<TeamProUser> teamProUsers);

    Page<TeamProUser> fetchBagRelationships(Page<TeamProUser> teamProUsers);
}
