package bham.team.web.rest;

import bham.team.domain.Society;
import bham.team.domain.UserPreferences;
import bham.team.repository.SocietyRepository;
import bham.team.repository.UserPreferencesRepository;
import bham.team.web.rest.errors.BadRequestAlertException;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import java.net.URI;
import java.net.URISyntaxException;
import java.util.*;
import java.util.List;
import java.util.Objects;
import java.util.Optional;
import java.util.stream.Collectors;
import java.util.stream.StreamSupport;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import tech.jhipster.web.util.HeaderUtil;
import tech.jhipster.web.util.ResponseUtil;

/**
 * REST controller for managing {@link bham.team.domain.UserPreferences}.
 */
@RestController
@RequestMapping("/api/user-preferences")
@Transactional
public class UserPreferencesResource {

    private static final Logger LOG = LoggerFactory.getLogger(UserPreferencesResource.class);

    private static final String ENTITY_NAME = "userPreferences";

    @Value("${jhipster.clientApp.name}")
    private String applicationName;

    private final UserPreferencesRepository userPreferencesRepository;
    private final SocietyRepository societyRepository;

    public UserPreferencesResource(UserPreferencesRepository userPreferencesRepository, SocietyRepository societyRepository) {
        this.userPreferencesRepository = userPreferencesRepository;
        this.societyRepository = societyRepository;
    }

    /**
     * {@code POST  /user-preferences} : Create a new userPreferences.
     *
     * @param userPreferences the userPreferences to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with body the new userPreferences, or with status {@code 400 (Bad Request)} if the userPreferences has already an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("")
    public ResponseEntity<UserPreferences> createUserPreferences(@Valid @RequestBody UserPreferences userPreferences)
        throws URISyntaxException {
        LOG.debug("REST request to save UserPreferences : {}", userPreferences);
        if (userPreferences.getId() != null) {
            throw new BadRequestAlertException("A new userPreferences cannot already have an ID", ENTITY_NAME, "idexists");
        }
        userPreferences = userPreferencesRepository.save(userPreferences);
        return ResponseEntity.created(new URI("/api/user-preferences/" + userPreferences.getId()))
            .headers(HeaderUtil.createEntityCreationAlert(applicationName, false, ENTITY_NAME, userPreferences.getId().toString()))
            .body(userPreferences);
    }

    /**
     * {@code PUT  /user-preferences/:id} : Updates an existing userPreferences.
     *
     * @param id the id of the userPreferences to save.
     * @param userPreferences the userPreferences to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated userPreferences,
     * or with status {@code 400 (Bad Request)} if the userPreferences is not valid,
     * or with status {@code 500 (Internal Server Error)} if the userPreferences couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/{id}")
    public ResponseEntity<UserPreferences> updateUserPreferences(
        @PathVariable(value = "id", required = false) final Long id,
        @Valid @RequestBody UserPreferences userPreferences
    ) throws URISyntaxException {
        LOG.debug("REST request to update UserPreferences : {}, {}", id, userPreferences);
        if (userPreferences.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, userPreferences.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!userPreferencesRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        userPreferences = userPreferencesRepository.save(userPreferences);
        return ResponseEntity.ok()
            .headers(HeaderUtil.createEntityUpdateAlert(applicationName, false, ENTITY_NAME, userPreferences.getId().toString()))
            .body(userPreferences);
    }

    /**
     * {@code PATCH  /user-preferences/:id} : Partial updates given fields of an existing userPreferences, field will ignore if it is null
     *
     * @param id the id of the userPreferences to save.
     * @param userPreferences the userPreferences to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated userPreferences,
     * or with status {@code 400 (Bad Request)} if the userPreferences is not valid,
     * or with status {@code 404 (Not Found)} if the userPreferences is not found,
     * or with status {@code 500 (Internal Server Error)} if the userPreferences couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/{id}", consumes = { "application/json", "application/merge-patch+json" })
    public ResponseEntity<UserPreferences> partialUpdateUserPreferences(
        @PathVariable(value = "id", required = false) final Long id,
        @NotNull @RequestBody UserPreferences userPreferences
    ) throws URISyntaxException {
        LOG.debug("REST request to partial update UserPreferences partially : {}, {}", id, userPreferences);
        if (userPreferences.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, userPreferences.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!userPreferencesRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        Optional<UserPreferences> result = userPreferencesRepository
            .findById(userPreferences.getId())
            .map(existingUserPreferences -> {
                if (userPreferences.getPreferredCategories() != null) {
                    existingUserPreferences.setPreferredCategories(userPreferences.getPreferredCategories());
                }
                if (userPreferences.getEventPreference() != null) {
                    existingUserPreferences.setEventPreference(userPreferences.getEventPreference());
                }
                if (userPreferences.getAvailableDays() != null) {
                    existingUserPreferences.setAvailableDays(userPreferences.getAvailableDays());
                }
                if (userPreferences.getSelectionFactors() != null) {
                    existingUserPreferences.setSelectionFactors(userPreferences.getSelectionFactors());
                }
                if (userPreferences.getCreatedAt() != null) {
                    existingUserPreferences.setCreatedAt(userPreferences.getCreatedAt());
                }
                if (userPreferences.getLastUpdatedAt() != null) {
                    existingUserPreferences.setLastUpdatedAt(userPreferences.getLastUpdatedAt());
                }

                return existingUserPreferences;
            })
            .map(userPreferencesRepository::save);

        return ResponseUtil.wrapOrNotFound(
            result,
            HeaderUtil.createEntityUpdateAlert(applicationName, false, ENTITY_NAME, userPreferences.getId().toString())
        );
    }

    /**
     * {@code GET  /user-preferences} : get all the userPreferences.
     *
     * @param filter the filter of the request.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of userPreferences in body.
     */
    @GetMapping("")
    public List<UserPreferences> getAllUserPreferences(@RequestParam(name = "filter", required = false) String filter) {
        if ("user-is-null".equals(filter)) {
            LOG.debug("REST request to get all UserPreferencess where user is null");
            return StreamSupport.stream(userPreferencesRepository.findAll().spliterator(), false)
                .filter(userPreferences -> userPreferences.getUser() == null)
                .toList();
        }
        LOG.debug("REST request to get all UserPreferences");
        return userPreferencesRepository.findAll();
    }

    @GetMapping("/recommendations")
    public ResponseEntity<List<Society>> getRecommendations() {
        LOG.debug("REST request to get recommended societies");

        // 1. 获取最新一条用户偏好记录
        Optional<UserPreferences> latestUserPreferences = userPreferencesRepository
            .findAll()
            .stream()
            .max(Comparator.comparing(UserPreferences::getCreatedAt));

        if (latestUserPreferences.isEmpty()) {
            return ResponseEntity.ok(Collections.emptyList()); // 如果没有用户偏好数据，返回空列表
        }

        UserPreferences preferences = latestUserPreferences.get();
        String[] preferredCategories = preferences.getPreferredCategories().split(",");
        String[] preferredEvents = preferences.getEventPreference().split(",");

        // 2. 获取所有社团
        List<Society> allSocieties = societyRepository.findAll();

        // 3. 过滤社团，匹配用户偏好
        List<Society> recommendedSocieties = allSocieties
            .stream()
            .filter(
                society ->
                    Arrays.stream(preferredCategories).anyMatch(category -> society.getTags().contains(category)) ||
                    Arrays.stream(preferredEvents).anyMatch(event -> society.getTags().contains(event))
            )
            .limit(5) // 取前 5 个匹配的社团
            .collect(Collectors.toList());

        return ResponseEntity.ok(recommendedSocieties);
    }

    /**
     * {@code GET  /user-preferences/:id} : get the "id" userPreferences.
     *
     * @param id the id of the userPreferences to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the userPreferences, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/{id}")
    public ResponseEntity<UserPreferences> getUserPreferences(@PathVariable("id") Long id) {
        LOG.debug("REST request to get UserPreferences : {}", id);
        Optional<UserPreferences> userPreferences = userPreferencesRepository.findById(id);
        return ResponseUtil.wrapOrNotFound(userPreferences);
    }

    /**
     * {@code DELETE  /user-preferences/:id} : delete the "id" userPreferences.
     *
     * @param id the id of the userPreferences to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteUserPreferences(@PathVariable("id") Long id) {
        LOG.debug("REST request to delete UserPreferences : {}", id);
        userPreferencesRepository.deleteById(id);
        return ResponseEntity.noContent()
            .headers(HeaderUtil.createEntityDeletionAlert(applicationName, false, ENTITY_NAME, id.toString()))
            .build();
    }
}
