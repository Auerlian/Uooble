package bham.team.web.rest;

import bham.team.domain.TeamAdmin;
import bham.team.repository.TeamAdminRepository;
import bham.team.web.rest.errors.BadRequestAlertException;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import java.net.URI;
import java.net.URISyntaxException;
import java.util.List;
import java.util.Objects;
import java.util.Optional;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import tech.jhipster.web.util.HeaderUtil;
import tech.jhipster.web.util.ResponseUtil;

/**
 * REST controller for managing {@link bham.team.domain.TeamAdmin}.
 */
@RestController
@RequestMapping("/api/team-admins")
@Transactional
public class TeamAdminResource {

    private static final Logger LOG = LoggerFactory.getLogger(TeamAdminResource.class);

    private static final String ENTITY_NAME = "teamAdmin";

    @Value("${jhipster.clientApp.name}")
    private String applicationName;

    private final TeamAdminRepository teamAdminRepository;

    public TeamAdminResource(TeamAdminRepository teamAdminRepository) {
        this.teamAdminRepository = teamAdminRepository;
    }

    /**
     * {@code POST  /team-admins} : Create a new teamAdmin.
     *
     * @param teamAdmin the teamAdmin to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with body the new teamAdmin, or with status {@code 400 (Bad Request)} if the teamAdmin has already an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("")
    public ResponseEntity<TeamAdmin> createTeamAdmin(@Valid @RequestBody TeamAdmin teamAdmin) throws URISyntaxException {
        LOG.debug("REST request to save TeamAdmin : {}", teamAdmin);
        if (teamAdmin.getId() != null) {
            throw new BadRequestAlertException("A new teamAdmin cannot already have an ID", ENTITY_NAME, "idexists");
        }
        teamAdmin = teamAdminRepository.save(teamAdmin);
        return ResponseEntity.created(new URI("/api/team-admins/" + teamAdmin.getId()))
            .headers(HeaderUtil.createEntityCreationAlert(applicationName, false, ENTITY_NAME, teamAdmin.getId().toString()))
            .body(teamAdmin);
    }

    /**
     * {@code PUT  /team-admins/:id} : Updates an existing teamAdmin.
     *
     * @param id the id of the teamAdmin to save.
     * @param teamAdmin the teamAdmin to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated teamAdmin,
     * or with status {@code 400 (Bad Request)} if the teamAdmin is not valid,
     * or with status {@code 500 (Internal Server Error)} if the teamAdmin couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/{id}")
    public ResponseEntity<TeamAdmin> updateTeamAdmin(
        @PathVariable(value = "id", required = false) final Long id,
        @Valid @RequestBody TeamAdmin teamAdmin
    ) throws URISyntaxException {
        LOG.debug("REST request to update TeamAdmin : {}, {}", id, teamAdmin);
        if (teamAdmin.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, teamAdmin.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!teamAdminRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        teamAdmin = teamAdminRepository.save(teamAdmin);
        return ResponseEntity.ok()
            .headers(HeaderUtil.createEntityUpdateAlert(applicationName, false, ENTITY_NAME, teamAdmin.getId().toString()))
            .body(teamAdmin);
    }

    /**
     * {@code PATCH  /team-admins/:id} : Partial updates given fields of an existing teamAdmin, field will ignore if it is null
     *
     * @param id the id of the teamAdmin to save.
     * @param teamAdmin the teamAdmin to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated teamAdmin,
     * or with status {@code 400 (Bad Request)} if the teamAdmin is not valid,
     * or with status {@code 404 (Not Found)} if the teamAdmin is not found,
     * or with status {@code 500 (Internal Server Error)} if the teamAdmin couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/{id}", consumes = { "application/json", "application/merge-patch+json" })
    public ResponseEntity<TeamAdmin> partialUpdateTeamAdmin(
        @PathVariable(value = "id", required = false) final Long id,
        @NotNull @RequestBody TeamAdmin teamAdmin
    ) throws URISyntaxException {
        LOG.debug("REST request to partial update TeamAdmin partially : {}, {}", id, teamAdmin);
        if (teamAdmin.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, teamAdmin.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!teamAdminRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        Optional<TeamAdmin> result = teamAdminRepository
            .findById(teamAdmin.getId())
            .map(existingTeamAdmin -> {
                if (teamAdmin.getAdminID() != null) {
                    existingTeamAdmin.setAdminID(teamAdmin.getAdminID());
                }
                if (teamAdmin.getAdminName() != null) {
                    existingTeamAdmin.setAdminName(teamAdmin.getAdminName());
                }
                if (teamAdmin.getRole() != null) {
                    existingTeamAdmin.setRole(teamAdmin.getRole());
                }
                if (teamAdmin.getEmail() != null) {
                    existingTeamAdmin.setEmail(teamAdmin.getEmail());
                }
                if (teamAdmin.getCreatedAt() != null) {
                    existingTeamAdmin.setCreatedAt(teamAdmin.getCreatedAt());
                }

                return existingTeamAdmin;
            })
            .map(teamAdminRepository::save);

        return ResponseUtil.wrapOrNotFound(
            result,
            HeaderUtil.createEntityUpdateAlert(applicationName, false, ENTITY_NAME, teamAdmin.getId().toString())
        );
    }

    /**
     * {@code GET  /team-admins} : get all the teamAdmins.
     *
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of teamAdmins in body.
     */
    @GetMapping("")
    public List<TeamAdmin> getAllTeamAdmins() {
        LOG.debug("REST request to get all TeamAdmins");
        return teamAdminRepository.findAll();
    }

    /**
     * {@code GET  /team-admins/:id} : get the "id" teamAdmin.
     *
     * @param id the id of the teamAdmin to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the teamAdmin, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/{id}")
    public ResponseEntity<TeamAdmin> getTeamAdmin(@PathVariable("id") Long id) {
        LOG.debug("REST request to get TeamAdmin : {}", id);
        Optional<TeamAdmin> teamAdmin = teamAdminRepository.findById(id);
        return ResponseUtil.wrapOrNotFound(teamAdmin);
    }

    /**
     * {@code DELETE  /team-admins/:id} : delete the "id" teamAdmin.
     *
     * @param id the id of the teamAdmin to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTeamAdmin(@PathVariable("id") Long id) {
        LOG.debug("REST request to delete TeamAdmin : {}", id);
        teamAdminRepository.deleteById(id);
        return ResponseEntity.noContent()
            .headers(HeaderUtil.createEntityDeletionAlert(applicationName, false, ENTITY_NAME, id.toString()))
            .build();
    }
}
