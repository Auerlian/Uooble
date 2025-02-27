package bham.team.web.rest;

import bham.team.domain.SocialMediaProfile;
import bham.team.repository.SocialMediaProfileRepository;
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
 * REST controller for managing {@link bham.team.domain.SocialMediaProfile}.
 */
@RestController
@RequestMapping("/api/social-media-profiles")
@Transactional
public class SocialMediaProfileResource {

    private static final Logger LOG = LoggerFactory.getLogger(SocialMediaProfileResource.class);

    private static final String ENTITY_NAME = "socialMediaProfile";

    @Value("${jhipster.clientApp.name}")
    private String applicationName;

    private final SocialMediaProfileRepository socialMediaProfileRepository;

    public SocialMediaProfileResource(SocialMediaProfileRepository socialMediaProfileRepository) {
        this.socialMediaProfileRepository = socialMediaProfileRepository;
    }

    /**
     * {@code POST  /social-media-profiles} : Create a new socialMediaProfile.
     *
     * @param socialMediaProfile the socialMediaProfile to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with body the new socialMediaProfile, or with status {@code 400 (Bad Request)} if the socialMediaProfile has already an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("")
    public ResponseEntity<SocialMediaProfile> createSocialMediaProfile(@Valid @RequestBody SocialMediaProfile socialMediaProfile)
        throws URISyntaxException {
        LOG.debug("REST request to save SocialMediaProfile : {}", socialMediaProfile);
        if (socialMediaProfile.getId() != null) {
            throw new BadRequestAlertException("A new socialMediaProfile cannot already have an ID", ENTITY_NAME, "idexists");
        }
        socialMediaProfile = socialMediaProfileRepository.save(socialMediaProfile);
        return ResponseEntity.created(new URI("/api/social-media-profiles/" + socialMediaProfile.getId()))
            .headers(HeaderUtil.createEntityCreationAlert(applicationName, false, ENTITY_NAME, socialMediaProfile.getId().toString()))
            .body(socialMediaProfile);
    }

    /**
     * {@code PUT  /social-media-profiles/:id} : Updates an existing socialMediaProfile.
     *
     * @param id the id of the socialMediaProfile to save.
     * @param socialMediaProfile the socialMediaProfile to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated socialMediaProfile,
     * or with status {@code 400 (Bad Request)} if the socialMediaProfile is not valid,
     * or with status {@code 500 (Internal Server Error)} if the socialMediaProfile couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/{id}")
    public ResponseEntity<SocialMediaProfile> updateSocialMediaProfile(
        @PathVariable(value = "id", required = false) final Long id,
        @Valid @RequestBody SocialMediaProfile socialMediaProfile
    ) throws URISyntaxException {
        LOG.debug("REST request to update SocialMediaProfile : {}, {}", id, socialMediaProfile);
        if (socialMediaProfile.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, socialMediaProfile.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!socialMediaProfileRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        socialMediaProfile = socialMediaProfileRepository.save(socialMediaProfile);
        return ResponseEntity.ok()
            .headers(HeaderUtil.createEntityUpdateAlert(applicationName, false, ENTITY_NAME, socialMediaProfile.getId().toString()))
            .body(socialMediaProfile);
    }

    /**
     * {@code PATCH  /social-media-profiles/:id} : Partial updates given fields of an existing socialMediaProfile, field will ignore if it is null
     *
     * @param id the id of the socialMediaProfile to save.
     * @param socialMediaProfile the socialMediaProfile to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated socialMediaProfile,
     * or with status {@code 400 (Bad Request)} if the socialMediaProfile is not valid,
     * or with status {@code 404 (Not Found)} if the socialMediaProfile is not found,
     * or with status {@code 500 (Internal Server Error)} if the socialMediaProfile couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/{id}", consumes = { "application/json", "application/merge-patch+json" })
    public ResponseEntity<SocialMediaProfile> partialUpdateSocialMediaProfile(
        @PathVariable(value = "id", required = false) final Long id,
        @NotNull @RequestBody SocialMediaProfile socialMediaProfile
    ) throws URISyntaxException {
        LOG.debug("REST request to partial update SocialMediaProfile partially : {}, {}", id, socialMediaProfile);
        if (socialMediaProfile.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, socialMediaProfile.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!socialMediaProfileRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        Optional<SocialMediaProfile> result = socialMediaProfileRepository
            .findById(socialMediaProfile.getId())
            .map(existingSocialMediaProfile -> {
                if (socialMediaProfile.getType() != null) {
                    existingSocialMediaProfile.setType(socialMediaProfile.getType());
                }
                if (socialMediaProfile.getUrl() != null) {
                    existingSocialMediaProfile.setUrl(socialMediaProfile.getUrl());
                }

                return existingSocialMediaProfile;
            })
            .map(socialMediaProfileRepository::save);

        return ResponseUtil.wrapOrNotFound(
            result,
            HeaderUtil.createEntityUpdateAlert(applicationName, false, ENTITY_NAME, socialMediaProfile.getId().toString())
        );
    }

    /**
     * {@code GET  /social-media-profiles} : get all the socialMediaProfiles.
     *
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of socialMediaProfiles in body.
     */
    @GetMapping("")
    public List<SocialMediaProfile> getAllSocialMediaProfiles() {
        LOG.debug("REST request to get all SocialMediaProfiles");
        return socialMediaProfileRepository.findAll();
    }

    /**
     * {@code GET  /social-media-profiles/:id} : get the "id" socialMediaProfile.
     *
     * @param id the id of the socialMediaProfile to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the socialMediaProfile, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/{id}")
    public ResponseEntity<SocialMediaProfile> getSocialMediaProfile(@PathVariable("id") Long id) {
        LOG.debug("REST request to get SocialMediaProfile : {}", id);
        Optional<SocialMediaProfile> socialMediaProfile = socialMediaProfileRepository.findById(id);
        return ResponseUtil.wrapOrNotFound(socialMediaProfile);
    }

    /**
     * {@code DELETE  /social-media-profiles/:id} : delete the "id" socialMediaProfile.
     *
     * @param id the id of the socialMediaProfile to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteSocialMediaProfile(@PathVariable("id") Long id) {
        LOG.debug("REST request to delete SocialMediaProfile : {}", id);
        socialMediaProfileRepository.deleteById(id);
        return ResponseEntity.noContent()
            .headers(HeaderUtil.createEntityDeletionAlert(applicationName, false, ENTITY_NAME, id.toString()))
            .build();
    }
}
