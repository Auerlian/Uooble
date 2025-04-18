package bham.team.repository;

import bham.team.domain.TeamProUser;
import java.util.List;
import java.util.Optional;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

/**
 * Spring Data JPA repository for the TeamProUser entity.
 *
 * When extending this class, extend TeamProUserRepositoryWithBagRelationships too.
 * For more information refer to https://github.com/jhipster/generator-jhipster/issues/17990.
 *
 */

@Repository
public interface TeamProUserRepository extends TeamProUserRepositoryWithBagRelationships, JpaRepository<TeamProUser, Long> {
    default Optional<TeamProUser> findOneWithEagerRelationships(Long id) {
        return this.fetchBagRelationships(this.findOneWithToOneRelationships(id));
    }

    default List<TeamProUser> findAllWithEagerRelationships() {
        return this.fetchBagRelationships(this.findAllWithToOneRelationships());
    }

    default Page<TeamProUser> findAllWithEagerRelationships(Pageable pageable) {
        return this.fetchBagRelationships(this.findAllWithToOneRelationships(pageable));
    }

    Optional<TeamProUser> findBySysuser(bham.team.domain.User user);

    Optional<TeamProUser> findByUsername(String username);

    List<TeamProUser> findByUsernameContainingIgnoreCase(String username);

    // Find TeamProUser by the login of the associated User (sysuser)
    Optional<TeamProUser> findBySysuser_Login(String login);

    @Query(
        value = "select teamProUser from TeamProUser teamProUser left join fetch teamProUser.sysuser",
        countQuery = "select count(teamProUser) from TeamProUser teamProUser"
    )
    Page<TeamProUser> findAllWithToOneRelationships(Pageable pageable);

    @Query("select teamProUser from TeamProUser teamProUser left join fetch teamProUser.sysuser")
    List<TeamProUser> findAllWithToOneRelationships();

    @Query("select teamProUser from TeamProUser teamProUser left join fetch teamProUser.sysuser where teamProUser.id =:id")
    Optional<TeamProUser> findOneWithToOneRelationships(@Param("id") Long id);
}
