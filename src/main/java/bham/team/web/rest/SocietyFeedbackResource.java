package bham.team.web.rest;

import bham.team.domain.SocietyFeedback;
import bham.team.repository.SocietyFeedbackRepository;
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
 * REST controller for managing {@link bham.team.domain.SocietyFeedback}.
 */
@RestController
@RequestMapping("/api/society-feedbacks")
@Transactional
public class SocietyFeedbackResource {

    private static final Logger LOG = LoggerFactory.getLogger(SocietyFeedbackResource.class);

    private static final String ENTITY_NAME = "societyFeedback";

    @Value("${jhipster.clientApp.name}")
    private String applicationName;

    private final SocietyFeedbackRepository societyFeedbackRepository;

    public SocietyFeedbackResource(SocietyFeedbackRepository societyFeedbackRepository) {
        this.societyFeedbackRepository = societyFeedbackRepository;
    }

    /**
     * {@code POST  /society-feedbacks} : Create a new societyFeedback.
     *
     * @param societyFeedback the societyFeedback to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with body the new societyFeedback, or with status {@code 400 (Bad Request)} if the societyFeedback has already an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("")
    public ResponseEntity<SocietyFeedback> createSocietyFeedback(@Valid @RequestBody SocietyFeedback societyFeedback)
        throws URISyntaxException {
        LOG.debug("REST request to save SocietyFeedback : {}", societyFeedback);
        if (societyFeedback.getId() != null) {
            throw new BadRequestAlertException("A new societyFeedback cannot already have an ID", ENTITY_NAME, "idexists");
        }
        societyFeedback = societyFeedbackRepository.save(societyFeedback);
        return ResponseEntity.created(new URI("/api/society-feedbacks/" + societyFeedback.getId()))
            .headers(HeaderUtil.createEntityCreationAlert(applicationName, false, ENTITY_NAME, societyFeedback.getId().toString()))
            .body(societyFeedback);
    }

    /**
     * {@code PUT  /society-feedbacks/:id} : Updates an existing societyFeedback.
     *
     * @param id the id of the societyFeedback to save.
     * @param societyFeedback the societyFeedback to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated societyFeedback,
     * or with status {@code 400 (Bad Request)} if the societyFeedback is not valid,
     * or with status {@code 500 (Internal Server Error)} if the societyFeedback couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/{id}")
    public ResponseEntity<SocietyFeedback> updateSocietyFeedback(
        @PathVariable(value = "id", required = false) final Long id,
        @Valid @RequestBody SocietyFeedback societyFeedback
    ) throws URISyntaxException {
        LOG.debug("REST request to update SocietyFeedback : {}, {}", id, societyFeedback);
        if (societyFeedback.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, societyFeedback.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!societyFeedbackRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        societyFeedback = societyFeedbackRepository.save(societyFeedback);
        return ResponseEntity.ok()
            .headers(HeaderUtil.createEntityUpdateAlert(applicationName, false, ENTITY_NAME, societyFeedback.getId().toString()))
            .body(societyFeedback);
    }

    /**
     * {@code PATCH  /society-feedbacks/:id} : Partial updates given fields of an existing societyFeedback, field will ignore if it is null
     *
     * @param id the id of the societyFeedback to save.
     * @param societyFeedback the societyFeedback to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated societyFeedback,
     * or with status {@code 400 (Bad Request)} if the societyFeedback is not valid,
     * or with status {@code 404 (Not Found)} if the societyFeedback is not found,
     * or with status {@code 500 (Internal Server Error)} if the societyFeedback couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/{id}", consumes = { "application/json", "application/merge-patch+json" })
    public ResponseEntity<SocietyFeedback> partialUpdateSocietyFeedback(
        @PathVariable(value = "id", required = false) final Long id,
        @NotNull @RequestBody SocietyFeedback societyFeedback
    ) throws URISyntaxException {
        LOG.debug("REST request to partial update SocietyFeedback partially : {}, {}", id, societyFeedback);
        if (societyFeedback.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, societyFeedback.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!societyFeedbackRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        Optional<SocietyFeedback> result = societyFeedbackRepository
            .findById(societyFeedback.getId())
            .map(existingSocietyFeedback -> {
                if (societyFeedback.getComment() != null) {
                    existingSocietyFeedback.setComment(societyFeedback.getComment());
                }
                if (societyFeedback.getRating() != null) {
                    existingSocietyFeedback.setRating(societyFeedback.getRating());
                }
                if (societyFeedback.getCreatedDate() != null) {
                    existingSocietyFeedback.setCreatedDate(societyFeedback.getCreatedDate());
                }

                return existingSocietyFeedback;
            })
            .map(societyFeedbackRepository::save);

        return ResponseUtil.wrapOrNotFound(
            result,
            HeaderUtil.createEntityUpdateAlert(applicationName, false, ENTITY_NAME, societyFeedback.getId().toString())
        );
    }

    /**
     * {@code GET  /society-feedbacks} : get all the societyFeedbacks.
     *
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of societyFeedbacks in body.
     */
    @GetMapping("")
    public List<SocietyFeedback> getAllSocietyFeedbacks() {
        LOG.debug("REST request to get all SocietyFeedbacks");
        return societyFeedbackRepository.findAll();
    }

    /**
     * {@code GET  /society-feedbacks/:id} : get the "id" societyFeedback.
     *
     * @param id the id of the societyFeedback to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the societyFeedback, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/{id}")
    public ResponseEntity<SocietyFeedback> getSocietyFeedback(@PathVariable("id") Long id) {
        LOG.debug("REST request to get SocietyFeedback : {}", id);
        Optional<SocietyFeedback> societyFeedback = societyFeedbackRepository.findById(id);
        return ResponseUtil.wrapOrNotFound(societyFeedback);
    }

    /**
     * {@code DELETE  /society-feedbacks/:id} : delete the "id" societyFeedback.
     *
     * @param id the id of the societyFeedback to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteSocietyFeedback(@PathVariable("id") Long id) {
        LOG.debug("REST request to delete SocietyFeedback : {}", id);
        societyFeedbackRepository.deleteById(id);
        return ResponseEntity.noContent()
            .headers(HeaderUtil.createEntityDeletionAlert(applicationName, false, ENTITY_NAME, id.toString()))
            .build();
    }
}
