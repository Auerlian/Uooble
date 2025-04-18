package bham.team.web.rest;

import bham.team.domain.Society;
import bham.team.domain.SocietyMembership;
import bham.team.domain.TeamProUser;
import bham.team.domain.User;
import bham.team.repository.SocietyMembershipRepository;
import bham.team.repository.TeamProUserRepository;
import bham.team.repository.UserRepository;
import bham.team.security.SecurityUtils;
import bham.team.service.TeamProUserService;
import bham.team.web.rest.errors.BadRequestAlertException;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import java.net.URI;
import java.net.URISyntaxException;
import java.util.List;
import java.util.Objects;
import java.util.Optional;
import java.util.Set;
import java.util.stream.Collectors;
import java.util.stream.StreamSupport;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import tech.jhipster.web.util.HeaderUtil;
import tech.jhipster.web.util.ResponseUtil;

/**
 * REST controller for managing {@link bham.team.domain.TeamProUser}.
 */
@RestController
@RequestMapping("/api/team-pro-users")
@Transactional
public class TeamProUserResource {

    private static final Logger LOG = LoggerFactory.getLogger(TeamProUserResource.class);

    private static final String ENTITY_NAME = "teamProUser";

    @Value("${jhipster.clientApp.name}")
    private String applicationName;

    private final TeamProUserRepository teamProUserRepository;

    private final UserRepository userRepository; // 新增

    private final TeamProUserService teamProUserService;

    private final SocietyMembershipRepository societyMembershipRepository;

    public TeamProUserResource(
        TeamProUserRepository teamProUserRepository,
        UserRepository userRepository,
        TeamProUserService teamProUserService,
        SocietyMembershipRepository societyMembershipRepository
    ) {
        this.teamProUserRepository = teamProUserRepository;
        this.userRepository = userRepository;
        this.teamProUserService = teamProUserService;
        this.societyMembershipRepository = societyMembershipRepository;
    }

    /**
     * {@code POST  /team-pro-users} : Create a new teamProUser.
     *
     * @param teamProUser the teamProUser to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with
     *         body the new teamProUser, or with status {@code 400 (Bad Request)} if
     *         the teamProUser has already an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("")
    public ResponseEntity<TeamProUser> createTeamProUser(@Valid @RequestBody TeamProUser teamProUser) throws URISyntaxException {
        LOG.debug("REST request to save TeamProUser : {}", teamProUser);
        if (teamProUser.getId() != null) {
            throw new BadRequestAlertException("A new teamProUser cannot already have an ID", ENTITY_NAME, "idexists");
        }
        teamProUser = teamProUserRepository.save(teamProUser);
        return ResponseEntity.created(new URI("/api/team-pro-users/" + teamProUser.getId()))
            .headers(HeaderUtil.createEntityCreationAlert(applicationName, false, ENTITY_NAME, teamProUser.getId().toString()))
            .body(teamProUser);
    }

    /**
     * {@code PUT  /team-pro-users/:id} : Updates an existing teamProUser.
     *
     * @param id          the id of the teamProUser to save.
     * @param teamProUser the teamProUser to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body
     *         the updated teamProUser,
     *         or with status {@code 400 (Bad Request)} if the teamProUser is not
     *         valid,
     *         or with status {@code 500 (Internal Server Error)} if the teamProUser
     *         couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/{id}")
    public ResponseEntity<TeamProUser> updateTeamProUser(
        @PathVariable(value = "id", required = false) final Long id,
        @Valid @RequestBody TeamProUser teamProUser
    ) throws URISyntaxException {
        LOG.debug("REST request to update TeamProUser : {}, {}", id, teamProUser);
        if (teamProUser.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, teamProUser.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!teamProUserRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        teamProUser = teamProUserRepository.save(teamProUser);
        return ResponseEntity.ok()
            .headers(HeaderUtil.createEntityUpdateAlert(applicationName, false, ENTITY_NAME, teamProUser.getId().toString()))
            .body(teamProUser);
    }

    /**
     * {@code PATCH  /team-pro-users/:id} : Partial updates given fields of an
     * existing teamProUser, field will ignore if it is null
     *
     * @param id          the id of the teamProUser to save.
     * @param teamProUser the teamProUser to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body
     *         the updated teamProUser,
     *         or with status {@code 400 (Bad Request)} if the teamProUser is not
     *         valid,
     *         or with status {@code 404 (Not Found)} if the teamProUser is not
     *         found,
     *         or with status {@code 500 (Internal Server Error)} if the teamProUser
     *         couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/{id}", consumes = { "application/json", "application/merge-patch+json" })
    public ResponseEntity<TeamProUser> partialUpdateTeamProUser(
        @PathVariable(value = "id", required = false) final Long id,
        @NotNull @RequestBody TeamProUser teamProUser
    ) throws URISyntaxException {
        LOG.debug("REST request to partial update TeamProUser partially : {}, {}", id, teamProUser);
        if (teamProUser.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, teamProUser.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!teamProUserRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        Optional<TeamProUser> result = teamProUserRepository
            .findById(teamProUser.getId())
            .map(existingTeamProUser -> {
                if (teamProUser.getUserID() != null) {
                    existingTeamProUser.setUserID(teamProUser.getUserID());
                }
                if (teamProUser.getUsername() != null) {
                    existingTeamProUser.setUsername(teamProUser.getUsername());
                }
                if (teamProUser.getEmail() != null) {
                    existingTeamProUser.setEmail(teamProUser.getEmail());
                }
                if (teamProUser.getPassword() != null) {
                    existingTeamProUser.setPassword(teamProUser.getPassword());
                }
                if (teamProUser.getAvatar() != null) {
                    existingTeamProUser.setAvatar(teamProUser.getAvatar());
                }
                if (teamProUser.getAvatarContentType() != null) {
                    existingTeamProUser.setAvatarContentType(teamProUser.getAvatarContentType());
                }
                if (teamProUser.getCreationtime() != null) {
                    existingTeamProUser.setCreationtime(teamProUser.getCreationtime());
                }
                if (teamProUser.getActivated() != null) {
                    existingTeamProUser.setActivated(teamProUser.getActivated());
                }
                if (teamProUser.getAuthority() != null) {
                    existingTeamProUser.setAuthority(teamProUser.getAuthority());
                }

                return existingTeamProUser;
            })
            .map(teamProUserRepository::save);

        return ResponseUtil.wrapOrNotFound(
            result,
            HeaderUtil.createEntityUpdateAlert(applicationName, false, ENTITY_NAME, teamProUser.getId().toString())
        );
    }

    /**
     * {@code GET  /team-pro-users} : get all the teamProUsers.
     *
     * @param filter the filter of the request.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list
     *         of teamProUsers in body.
     */
    @GetMapping("")
    public List<TeamProUser> getAllTeamProUsers(@RequestParam(name = "filter", required = false) String filter) {
        if ("teamadmin-is-null".equals(filter)) {
            LOG.debug("REST request to get all TeamProUsers where teamAdmin is null");
            return StreamSupport.stream(teamProUserRepository.findAll().spliterator(), false)
                .filter(teamProUser -> teamProUser.getTeamAdmin() == null)
                .toList();
        }
        LOG.debug("REST request to get all TeamProUsers");
        return teamProUserRepository.findAll();
    }

    /**
     * {@code GET  /team-pro-users/:id} : get the "id" teamProUser.
     *
     * @param id the id of the teamProUser to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body
     *         the teamProUser, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/{id}")
    public ResponseEntity<TeamProUser> getTeamProUser(@PathVariable("id") Long id) {
        LOG.debug("REST request to get TeamProUser : {}", id);
        Optional<TeamProUser> teamProUser = teamProUserRepository.findById(id);
        return ResponseUtil.wrapOrNotFound(teamProUser);
    }

    /**
     * {@code DELETE  /team-pro-users/:id} : delete the "id" teamProUser.
     *
     * @param id the id of the teamProUser to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTeamProUser(@PathVariable("id") Long id) {
        LOG.debug("REST request to delete TeamProUser : {}", id);
        teamProUserRepository.deleteById(id);
        return ResponseEntity.noContent()
            .headers(HeaderUtil.createEntityDeletionAlert(applicationName, false, ENTITY_NAME, id.toString()))
            .build();
    }

    @GetMapping("/me")
    public ResponseEntity<TeamProUser> getCurrentTeamProUser() {
        String login = SecurityUtils.getCurrentUserLogin().orElse(null);
        if (login == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        Optional<User> currentUser = userRepository.findOneByLogin(login);
        if (currentUser.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }

        Optional<TeamProUser> teamProUser = teamProUserRepository.findBySysuser(currentUser.orElseThrow());
        return ResponseUtil.wrapOrNotFound(teamProUser);
    }

    @PostMapping("/{id}/favorites/{societyId}")
    public ResponseEntity<Void> addFavorite(@PathVariable Long id, @PathVariable Long societyId) {
        teamProUserService.addFavorite(id, societyId);
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/{id}/favorites/{societyId}")
    public ResponseEntity<Void> removeFavorite(@PathVariable Long id, @PathVariable Long societyId) {
        teamProUserService.removeFavorite(id, societyId);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/{id}/favorites")
    public ResponseEntity<Set<Society>> getFavorites(@PathVariable Long id) {
        return ResponseEntity.of(teamProUserService.getFavorites(id));
    }

    // 获取当前用户收藏的所有社团
    @GetMapping("/me/favorites")
    public ResponseEntity<Set<Society>> getCurrentUserFavorites() {
        String login = SecurityUtils.getCurrentUserLogin().orElse(null);
        if (login == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        Optional<User> currentUser = userRepository.findOneByLogin(login);
        if (currentUser.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }

        Optional<TeamProUser> teamProUser = teamProUserRepository.findBySysuser(currentUser.orElseThrow());
        return teamProUser.map(user -> ResponseEntity.ok(user.getFavorites())).orElse(ResponseEntity.notFound().build());
    }

    // 添加收藏
    @PostMapping("/me/favorites/{societyId}")
    public ResponseEntity<Void> addCurrentUserFavorite(@PathVariable Long societyId) {
        String login = SecurityUtils.getCurrentUserLogin().orElse(null);
        if (login == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        Optional<User> currentUser = userRepository.findOneByLogin(login);
        if (currentUser.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }

        Optional<TeamProUser> teamProUser = teamProUserRepository.findBySysuser(currentUser.orElseThrow());
        if (teamProUser.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }

        teamProUserService.addFavorite(teamProUser.orElseThrow().getId(), societyId);
        return ResponseEntity.ok().build();
    }

    // 移除收藏
    @DeleteMapping("/me/favorites/{societyId}")
    public ResponseEntity<Void> removeCurrentUserFavorite(@PathVariable Long societyId) {
        String login = SecurityUtils.getCurrentUserLogin().orElse(null);
        if (login == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        Optional<User> currentUser = userRepository.findOneByLogin(login);
        if (currentUser.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }

        Optional<TeamProUser> teamProUser = teamProUserRepository.findBySysuser(currentUser.orElseThrow());
        if (teamProUser.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }

        teamProUserService.removeFavorite(teamProUser.orElseThrow().getId(), societyId);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/{id}/memberships")
    public ResponseEntity<List<SocietyMembership>> getUserMemberships(@PathVariable Long id) {
        Optional<TeamProUser> userOpt = teamProUserRepository.findById(id);
        if (userOpt.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        List<SocietyMembership> memberships = societyMembershipRepository.findByUserId(id);
        // 强制加载 Society 信息
        memberships.forEach(m -> {
            if (m.getSociety() != null) {
                m.getSociety().getTitle(); // lazy fetch 触发
                m.getSociety().getLogo();
                m.getSociety().getLogoContentType();
            }
        });
        return ResponseEntity.ok(memberships);
    }

    /**
     * {@code GET  /team-pro-users/search/:query} : search for teamProUsers by username.
     *
     * @param query the username query to search for.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of matching teamProUsers in body.
     */
    @GetMapping("/search/{query}")
    public ResponseEntity<List<TeamProUser>> searchTeamProUsersByUsername(@PathVariable String query) {
        LOG.debug("REST request to search TeamProUsers by username query: {}", query);
        // Simple search for demonstration; consider more sophisticated search/pagination for large datasets
        List<TeamProUser> results = teamProUserRepository.findByUsernameContainingIgnoreCase(query);
        return ResponseEntity.ok(results);
    }
}
