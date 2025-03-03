package bham.team.web.rest;

import bham.team.domain.Accessibility;
import bham.team.repository.AccessibilityRepository;
import bham.team.web.rest.errors.BadRequestAlertException;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import java.net.URI;
import java.net.URISyntaxException;
import java.util.List;
import java.util.Objects;
import java.util.Optional;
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
 * REST controller for managing {@link bham.team.domain.Accessibility}.
 */
@RestController
@RequestMapping("/api/accessibilities")
@Transactional
public class AccessibilityResource {

    private static final Logger LOG = LoggerFactory.getLogger(AccessibilityResource.class);

    private static final String ENTITY_NAME = "accessibility";

    @Value("${jhipster.clientApp.name}")
    private String applicationName;

    private final AccessibilityRepository accessibilityRepository;

    public AccessibilityResource(AccessibilityRepository accessibilityRepository) {
        this.accessibilityRepository = accessibilityRepository;
    }

    /**
     * {@code POST  /accessibilities} : Create a new accessibility.
     *
     * @param accessibility the accessibility to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with body the new accessibility, or with status {@code 400 (Bad Request)} if the accessibility has already an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("")
    public ResponseEntity<Accessibility> createAccessibility(@Valid @RequestBody Accessibility accessibility) throws URISyntaxException {
        LOG.debug("REST request to save Accessibility : {}", accessibility);
        if (accessibility.getId() != null) {
            throw new BadRequestAlertException("A new accessibility cannot already have an ID", ENTITY_NAME, "idexists");
        }
        accessibility = accessibilityRepository.save(accessibility);
        return ResponseEntity.created(new URI("/api/accessibilities/" + accessibility.getId()))
            .headers(HeaderUtil.createEntityCreationAlert(applicationName, false, ENTITY_NAME, accessibility.getId().toString()))
            .body(accessibility);
    }

    /**
     * {@code PUT  /accessibilities/:id} : Updates an existing accessibility.
     *
     * @param id the id of the accessibility to save.
     * @param accessibility the accessibility to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated accessibility,
     * or with status {@code 400 (Bad Request)} if the accessibility is not valid,
     * or with status {@code 500 (Internal Server Error)} if the accessibility couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/{id}")
    public ResponseEntity<Accessibility> updateAccessibility(
        @PathVariable(value = "id", required = false) final Long id,
        @Valid @RequestBody Accessibility accessibility
    ) throws URISyntaxException {
        LOG.debug("REST request to update Accessibility : {}, {}", id, accessibility);
        if (accessibility.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, accessibility.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!accessibilityRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        accessibility = accessibilityRepository.save(accessibility);
        return ResponseEntity.ok()
            .headers(HeaderUtil.createEntityUpdateAlert(applicationName, false, ENTITY_NAME, accessibility.getId().toString()))
            .body(accessibility);
    }

    /**
     * {@code PATCH  /accessibilities/:id} : Partial updates given fields of an existing accessibility, field will ignore if it is null
     *
     * @param id the id of the accessibility to save.
     * @param accessibility the accessibility to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated accessibility,
     * or with status {@code 400 (Bad Request)} if the accessibility is not valid,
     * or with status {@code 404 (Not Found)} if the accessibility is not found,
     * or with status {@code 500 (Internal Server Error)} if the accessibility couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/{id}", consumes = { "application/json", "application/merge-patch+json" })
    public ResponseEntity<Accessibility> partialUpdateAccessibility(
        @PathVariable(value = "id", required = false) final Long id,
        @NotNull @RequestBody Accessibility accessibility
    ) throws URISyntaxException {
        LOG.debug("REST request to partial update Accessibility partially : {}, {}", id, accessibility);
        if (accessibility.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, accessibility.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!accessibilityRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        Optional<Accessibility> result = accessibilityRepository
            .findById(accessibility.getId())
            .map(existingAccessibility -> {
                if (accessibility.getDarkMode() != null) {
                    existingAccessibility.setDarkMode(accessibility.getDarkMode());
                }
                if (accessibility.getHighContrast() != null) {
                    existingAccessibility.setHighContrast(accessibility.getHighContrast());
                }
                if (accessibility.getReducedMotion() != null) {
                    existingAccessibility.setReducedMotion(accessibility.getReducedMotion());
                }
                if (accessibility.getLandingPage() != null) {
                    existingAccessibility.setLandingPage(accessibility.getLandingPage());
                }
                if (accessibility.getLanguage() != null) {
                    existingAccessibility.setLanguage(accessibility.getLanguage());
                }
                if (accessibility.getFontSize() != null) {
                    existingAccessibility.setFontSize(accessibility.getFontSize());
                }

                return existingAccessibility;
            })
            .map(accessibilityRepository::save);

        return ResponseUtil.wrapOrNotFound(
            result,
            HeaderUtil.createEntityUpdateAlert(applicationName, false, ENTITY_NAME, accessibility.getId().toString())
        );
    }

    /**
     * {@code GET  /accessibilities} : get all the accessibilities.
     *
     * @param filter the filter of the request.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of accessibilities in body.
     */
    @GetMapping("")
    public List<Accessibility> getAllAccessibilities(@RequestParam(name = "filter", required = false) String filter) {
        if ("user-is-null".equals(filter)) {
            LOG.debug("REST request to get all Accessibilitys where user is null");
            return StreamSupport.stream(accessibilityRepository.findAll().spliterator(), false)
                .filter(accessibility -> accessibility.getUser() == null)
                .toList();
        }
        LOG.debug("REST request to get all Accessibilities");
        return accessibilityRepository.findAll();
    }

    /**
     * {@code GET  /accessibilities/:id} : get the "id" accessibility.
     *
     * @param id the id of the accessibility to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the accessibility, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/{id}")
    public ResponseEntity<Accessibility> getAccessibility(@PathVariable("id") Long id) {
        LOG.debug("REST request to get Accessibility : {}", id);
        Optional<Accessibility> accessibility = accessibilityRepository.findById(id);
        return ResponseUtil.wrapOrNotFound(accessibility);
    }

    /**
     * {@code DELETE  /accessibilities/:id} : delete the "id" accessibility.
     *
     * @param id the id of the accessibility to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAccessibility(@PathVariable("id") Long id) {
        LOG.debug("REST request to delete Accessibility : {}", id);
        accessibilityRepository.deleteById(id);
        return ResponseEntity.noContent()
            .headers(HeaderUtil.createEntityDeletionAlert(applicationName, false, ENTITY_NAME, id.toString()))
            .build();
    }
}
