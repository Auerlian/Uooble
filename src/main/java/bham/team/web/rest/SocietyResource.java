package bham.team.web.rest;

import bham.team.domain.Page;
import bham.team.domain.Society;
import bham.team.repository.PageRepository;
import bham.team.repository.SocietyRepository;
import bham.team.web.rest.errors.BadRequestAlertException;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import java.net.URI;
import java.net.URISyntaxException;
import java.util.List;
import java.util.Objects;
import java.util.Optional;
import java.util.Random;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import tech.jhipster.web.util.HeaderUtil;
import tech.jhipster.web.util.ResponseUtil;

/**
 * REST controller for managing {@link bham.team.domain.Society}.
 */
@RestController
@RequestMapping("/api/societies")
@Transactional
public class SocietyResource {

    private static final Logger LOG = LoggerFactory.getLogger(SocietyResource.class);

    private static final String ENTITY_NAME = "society";

    @Value("${jhipster.clientApp.name}")
    private String applicationName;

    private final SocietyRepository societyRepository;
    private final PageRepository pageRepository;

    public SocietyResource(SocietyRepository societyRepository, PageRepository pageRepository) {
        this.societyRepository = societyRepository;
        this.pageRepository = pageRepository;
    }

    /**
     * {@code POST  /societies} : Create a new society.
     *
     * @param society the society to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with body the new society, or with status {@code 400 (Bad Request)} if the society has already an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("")
    public ResponseEntity<Society> createSociety(@Valid @RequestBody Society society) throws URISyntaxException {
        LOG.debug("REST request to save Society : {}", society);
        if (society.getId() != null) {
            throw new BadRequestAlertException("A new society cannot already have an ID", ENTITY_NAME, "idexists");
        }
        society = societyRepository.save(society);

        Page detailPage = new Page();
        detailPage.setTitle(society.getTitle() + " Details");
        detailPage.setPageURL("/societies/" + society.getId());
        detailPage.setSociety(society);
        pageRepository.save(detailPage);

        return ResponseEntity.created(new URI("/api/societies/" + society.getId()))
            .headers(HeaderUtil.createEntityCreationAlert(applicationName, false, ENTITY_NAME, society.getId().toString()))
            .body(society);
    }

    /**
     * {@code PUT  /societies/:id} : Updates an existing society.
     *
     * @param id the id of the society to save.
     * @param society the society to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated society,
     * or with status {@code 400 (Bad Request)} if the society is not valid,
     * or with status {@code 500 (Internal Server Error)} if the society couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/{id}")
    public ResponseEntity<Society> updateSociety(
        @PathVariable(value = "id", required = false) final Long id,
        @Valid @RequestBody Society society
    ) throws URISyntaxException {
        LOG.debug("REST request to update Society : {}, {}", id, society);
        if (society.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, society.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!societyRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        society = societyRepository.save(society);
        return ResponseEntity.ok()
            .headers(HeaderUtil.createEntityUpdateAlert(applicationName, false, ENTITY_NAME, society.getId().toString()))
            .body(society);
    }

    /**
     * {@code PATCH  /societies/:id} : Partial updates given fields of an existing society, field will ignore if it is null
     *
     * @param id the id of the society to save.
     * @param society the society to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated society,
     * or with status {@code 400 (Bad Request)} if the society is not valid,
     * or with status {@code 404 (Not Found)} if the society is not found,
     * or with status {@code 500 (Internal Server Error)} if the society couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/{id}", consumes = { "application/json", "application/merge-patch+json" })
    public ResponseEntity<Society> partialUpdateSociety(
        @PathVariable(value = "id", required = false) final Long id,
        @NotNull @RequestBody Society society
    ) throws URISyntaxException {
        LOG.debug("REST request to partial update Society partially : {}, {}", id, society);
        if (society.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, society.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!societyRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        Optional<Society> result = societyRepository
            .findById(society.getId())
            .map(existingSociety -> {
                if (society.getTitle() != null) {
                    existingSociety.setTitle(society.getTitle());
                }
                if (society.getTagline() != null) {
                    existingSociety.setTagline(society.getTagline());
                }
                if (society.getDescription() != null) {
                    existingSociety.setDescription(society.getDescription());
                }
                if (society.getEmail() != null) {
                    existingSociety.setEmail(society.getEmail());
                }
                if (society.getLogo() != null) {
                    existingSociety.setLogo(society.getLogo());
                }
                if (society.getLogoContentType() != null) {
                    existingSociety.setLogoContentType(society.getLogoContentType());
                }
                if (society.getSocietyPicture() != null) {
                    existingSociety.setSocietyPicture(society.getSocietyPicture());
                }
                if (society.getSocietyPictureContentType() != null) {
                    existingSociety.setSocietyPictureContentType(society.getSocietyPictureContentType());
                }
                if (society.getSearchInfo() != null) {
                    existingSociety.setSearchInfo(society.getSearchInfo());
                }
                if (society.getWebsite() != null) {
                    existingSociety.setWebsite(society.getWebsite());
                }
                if (society.getActive() != null) {
                    existingSociety.setActive(society.getActive());
                }
                if (society.getRatingAverage() != null) {
                    existingSociety.setRatingAverage(society.getRatingAverage());
                }
                if (society.getCategory() != null) {
                    existingSociety.setCategory(society.getCategory());
                }
                if (society.getKeywords() != null) {
                    existingSociety.setKeywords(society.getKeywords());
                }

                return existingSociety;
            })
            .map(societyRepository::save);

        return ResponseUtil.wrapOrNotFound(
            result,
            HeaderUtil.createEntityUpdateAlert(applicationName, false, ENTITY_NAME, society.getId().toString())
        );
    }

    /**
     * {@code GET  /societies} : get all the societies.
     *
     * @param eagerload flag to eager load entities from relationships (This is applicable for many-to-many).
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of societies in body.
     */
    @GetMapping("")
    public org.springframework.data.domain.Page<Society> getAllSocieties(
        @RequestParam(name = "eagerload", required = false, defaultValue = "true") boolean eagerload,
        Pageable pageable
    ) {
        LOG.debug("REST request to get all Societies");
        if (eagerload) {
            return societyRepository.findAllWithEagerRelationships(pageable);
        } else {
            return societyRepository.findAll(pageable);
        }
    }

    @GetMapping("/random")
    public ResponseEntity<Society> getRandomSociety() {
        List<Society> societies = societyRepository.findAll();
        if (societies.isEmpty()) {
            return ResponseEntity.noContent().build();
        }
        Society randomSociety = societies.get(new Random().nextInt(societies.size()));
        return ResponseEntity.ok(randomSociety);
    }

    /**
     * {@code GET  /societies/:id} : get the "id" society.
     *
     * @param id the id of the society to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the society, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/{id}")
    public ResponseEntity<Society> getSociety(@PathVariable("id") Long id) {
        LOG.debug("REST request to get Society : {}", id);
        Optional<Society> society = societyRepository.findOneWithEagerRelationships(id);
        return ResponseUtil.wrapOrNotFound(society);
    }

    /**
     * {@code DELETE  /societies/:id} : delete the "id" society.
     *
     * @param id the id of the society to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteSociety(@PathVariable("id") Long id) {
        LOG.debug("REST request to delete Society : {}", id);
        societyRepository.deleteById(id);
        return ResponseEntity.noContent()
            .headers(HeaderUtil.createEntityDeletionAlert(applicationName, false, ENTITY_NAME, id.toString()))
            .build();
    }
}
