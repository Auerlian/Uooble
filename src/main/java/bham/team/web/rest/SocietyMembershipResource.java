package bham.team.web.rest;

import bham.team.domain.SocietyMembership;
import bham.team.domain.TeamProUser;
import bham.team.repository.SocietyMembershipRepository;
import bham.team.repository.TeamProUserRepository;
import bham.team.service.dto.MembershipRequestDTO;
import bham.team.web.rest.errors.BadRequestAlertException;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import java.net.URI;
import java.net.URISyntaxException;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Optional;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import tech.jhipster.web.util.HeaderUtil;
import tech.jhipster.web.util.ResponseUtil;

/**
 * REST controller for managing {@link bham.team.domain.SocietyMembership}.
 */
@RestController
@RequestMapping("/api/society-memberships")
@Transactional
public class SocietyMembershipResource {

    private static final Logger LOG = LoggerFactory.getLogger(SocietyMembershipResource.class);

    private static final String ENTITY_NAME = "societyMembership";

    @Value("${jhipster.clientApp.name}")
    private String applicationName;

    private final SocietyMembershipRepository societyMembershipRepository;
    private final bham.team.service.SocietyMembershipService societyMembershipService;

    public SocietyMembershipResource(
        SocietyMembershipRepository societyMembershipRepository,
        bham.team.service.SocietyMembershipService societyMembershipService,
        TeamProUserRepository teamProUserRepository,
        bham.team.service.SocietySecurityService societySecurityService
    ) {
        this.societyMembershipRepository = societyMembershipRepository;
        this.societyMembershipService = societyMembershipService;
    }

    /**
     * {@code POST  /society-memberships} : Create a new societyMembership.
     *
     * @param societyMembership the societyMembership to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with body the new societyMembership, or with status {@code 400 (Bad Request)} if the societyMembership has already an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("")
    public ResponseEntity<SocietyMembership> createSocietyMembership(@Valid @RequestBody SocietyMembership societyMembership)
        throws URISyntaxException {
        LOG.debug("REST request to save SocietyMembership : {}", societyMembership);
        if (societyMembership.getId() != null) {
            throw new BadRequestAlertException("A new societyMembership cannot already have an ID", ENTITY_NAME, "idexists");
        }
        societyMembership = societyMembershipRepository.save(societyMembership);
        return ResponseEntity.created(new URI("/api/society-memberships/" + societyMembership.getId()))
            .headers(HeaderUtil.createEntityCreationAlert(applicationName, false, ENTITY_NAME, societyMembership.getId().toString()))
            .body(societyMembership);
    }

    /**
     * {@code PUT  /society-memberships/:id} : Updates an existing societyMembership.
     *
     * @param id the id of the societyMembership to save.
     * @param societyMembership the societyMembership to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated societyMembership,
     * or with status {@code 400 (Bad Request)} if the societyMembership is not valid,
     * or with status {@code 500 (Internal Server Error)} if the societyMembership couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/{id}")
    public ResponseEntity<SocietyMembership> updateSocietyMembership(
        @PathVariable(value = "id", required = false) final Long id,
        @Valid @RequestBody SocietyMembership societyMembership
    ) throws URISyntaxException {
        LOG.debug("REST request to update SocietyMembership : {}, {}", id, societyMembership);
        if (societyMembership.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, societyMembership.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!societyMembershipRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        societyMembership = societyMembershipRepository.save(societyMembership);
        return ResponseEntity.ok()
            .headers(HeaderUtil.createEntityUpdateAlert(applicationName, false, ENTITY_NAME, societyMembership.getId().toString()))
            .body(societyMembership);
    }

    /**
     * {@code PATCH  /society-memberships/:id} : Partial updates given fields of an existing societyMembership, field will ignore if it is null
     *
     * @param id the id of the societyMembership to save.
     * @param societyMembership the societyMembership to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated societyMembership,
     * or with status {@code 400 (Bad Request)} if the societyMembership is not valid,
     * or with status {@code 404 (Not Found)} if the societyMembership is not found,
     * or with status {@code 500 (Internal Server Error)} if the societyMembership couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/{id}", consumes = { "application/json", "application/merge-patch+json" })
    public ResponseEntity<SocietyMembership> partialUpdateSocietyMembership(
        @PathVariable(value = "id", required = false) final Long id,
        @NotNull @RequestBody SocietyMembership societyMembership
    ) throws URISyntaxException {
        LOG.debug("REST request to partial update SocietyMembership partially : {}, {}", id, societyMembership);
        if (societyMembership.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, societyMembership.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!societyMembershipRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        Optional<SocietyMembership> result = societyMembershipRepository
            .findById(societyMembership.getId())
            .map(existingSocietyMembership -> {
                if (societyMembership.getJoiningTime() != null) {
                    existingSocietyMembership.setJoiningTime(societyMembership.getJoiningTime());
                }
                if (societyMembership.getMembership() != null) {
                    existingSocietyMembership.setMembership(societyMembership.getMembership());
                }
                if (societyMembership.getSocietyrank() != null) {
                    existingSocietyMembership.setSocietyrank(societyMembership.getSocietyrank());
                }

                return existingSocietyMembership;
            })
            .map(societyMembershipRepository::save);

        return ResponseUtil.wrapOrNotFound(
            result,
            HeaderUtil.createEntityUpdateAlert(applicationName, false, ENTITY_NAME, societyMembership.getId().toString())
        );
    }

    /**
     * {@code GET  /society-memberships} : get all the societyMemberships.
     *
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of societyMemberships in body.
     */
    @GetMapping("")
    public List<SocietyMembership> getAllSocietyMemberships() {
        LOG.debug("REST request to get all SocietyMemberships");
        return societyMembershipRepository.findAll();
    }

    /**
     * {@code GET  /society-memberships/:id} : get the "id" societyMembership.
     *
     * @param id the id of the societyMembership to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the societyMembership, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/{id}")
    public ResponseEntity<SocietyMembership> getSocietyMembership(@PathVariable("id") Long id) {
        LOG.debug("REST request to get SocietyMembership : {}", id);
        Optional<SocietyMembership> societyMembership = societyMembershipRepository.findById(id);
        return ResponseUtil.wrapOrNotFound(societyMembership);
    }

    /**
     * {@code DELETE  /society-memberships/:id} : delete the "id" societyMembership.
     *
     * @param id the id of the societyMembership to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteSocietyMembership(@PathVariable("id") Long id) {
        LOG.debug("REST request to delete SocietyMembership : {}", id);
        societyMembershipRepository.deleteById(id);
        return ResponseEntity.noContent()
            .headers(HeaderUtil.createEntityDeletionAlert(applicationName, false, ENTITY_NAME, id.toString()))
            .build();
    }

    @GetMapping("/status/{societyId}")
    public ResponseEntity<Map<String, Object>> getMembershipStatus(@PathVariable Long societyId) {
        Map<String, Object> response = new HashMap<>();
        try {
            Optional<SocietyMembership> optional = societyMembershipService.getMembershipForCurrentUser(societyId);
            if (optional.isPresent()) {
                SocietyMembership membership = optional.get();
                response.put("id", membership.getId());
                response.put("membership", membership.getMembership());
                response.put("joiningTime", membership.getJoiningTime());
            } else {
                response.put("membership", false);
            }
        } catch (BadRequestAlertException e) {
            // No TeamProUser found for the current login—treat as "not a member"
            response.put("membership", false);
        }
        return ResponseEntity.ok(response);
    }

    @PostMapping("/toggle")
    public ResponseEntity<Map<String, Object>> toggleMembership(@RequestBody MembershipRequestDTO request) {
        SocietyMembership updated = societyMembershipService.toggleMembershipForCurrentUser(request.getSocietyId());
        Map<String, Object> response = new HashMap<>();
        response.put("id", updated.getId());
        response.put("membership", updated.getMembership());
        response.put("joiningTime", updated.getJoiningTime());
        return ResponseEntity.ok(response);
    }

    /**
     * {@code GET /society/{societyId}/admins} : Get all admin members for a specific society.
     *
     * @param societyId the ID of the society.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of admin users in body.
     */
    @GetMapping("/society/{societyId}/admins")
    public ResponseEntity<List<TeamProUser>> getSocietyAdmins(@PathVariable Long societyId) {
        LOG.debug("REST request to get admins for Society ID: {}", societyId);
        List<TeamProUser> admins = societyMembershipService.getAdminsForSociety(societyId);
        return ResponseEntity.ok(admins);
    }

    /**
     * {@code POST /society/{societyId}/admins/{userId}} : Grant admin privileges to a user for a society.
     *
     * @param societyId the ID of the society.
     * @param userId the ID of the TeamProUser to make admin.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the updated SocietyMembership, or status {@code 404 (Not Found)}.
     */
    @PostMapping("/society/{societyId}/admins/{userId}")
    @PreAuthorize("hasAuthority('ROLE_ADMIN') or @societySecurityService.isSocietyAdminOrOwner(#societyId)")
    public ResponseEntity<SocietyMembership> addSocietyAdmin(@PathVariable Long societyId, @PathVariable Long userId) {
        LOG.debug("REST request to add user ID: {} as admin for Society ID: {}", userId, societyId);
        try {
            // Use orElseThrow to handle potential RuntimeExceptions from the service layer
            SocietyMembership membership = Optional.ofNullable(societyMembershipService.addAdminForSociety(societyId, userId)).orElseThrow(
                () -> new RuntimeException("Failed to add admin for society: " + societyId + ", user: " + userId)
            );
            return ResponseEntity.ok(membership);
        } catch (RuntimeException e) {
            // Consider more specific exception handling (e.g., UserNotFound, SocietyNotFound)
            LOG.error("Error adding admin: {}", e.getMessage());
            return ResponseEntity.notFound().build();
        }
    }

    /**
     * {@code DELETE /society/{societyId}/admins/{userId}} : Revoke admin privileges from a user for a society.
     *
     * @param societyId the ID of the society.
     * @param userId the ID of the TeamProUser to remove admin rights from.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the updated SocietyMembership, or status {@code 404 (Not Found)}.
     */
    @DeleteMapping("/society/{societyId}/admins/{userId}")
    @PreAuthorize("hasAuthority('ROLE_ADMIN') or @societySecurityService.isSocietyAdminOrOwner(#societyId)")
    public ResponseEntity<SocietyMembership> removeSocietyAdmin(@PathVariable Long societyId, @PathVariable Long userId) {
        LOG.debug("REST request to remove admin rights from user ID: {} for Society ID: {}", userId, societyId);
        try {
            // Use orElseThrow to handle potential RuntimeExceptions from the service layer
            SocietyMembership membership = Optional.ofNullable(
                societyMembershipService.removeAdminForSociety(societyId, userId)
            ).orElseThrow(() -> new RuntimeException("Failed to remove admin for society: " + societyId + ", user: " + userId));
            return ResponseEntity.ok(membership);
        } catch (RuntimeException e) {
            // Consider more specific exception handling
            LOG.error("Error removing admin: {}", e.getMessage());
            return ResponseEntity.notFound().build();
        }
    }
}
