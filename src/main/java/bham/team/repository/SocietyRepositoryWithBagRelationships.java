package bham.team.repository;

import bham.team.domain.Society;
import java.util.List;
import java.util.Optional;
import org.springframework.data.domain.Page;

public interface SocietyRepositoryWithBagRelationships {
    Optional<Society> fetchBagRelationships(Optional<Society> society);

    List<Society> fetchBagRelationships(List<Society> societies);

    Page<Society> fetchBagRelationships(Page<Society> societies);
}
