package bham.team.web.rest;

import bham.team.domain.SearchEngine;
import bham.team.repository.SearchEngineRepository;
import bham.team.service.SocietySearchService;
import bham.team.service.dto.SocietySearchResultDTO;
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
 * REST controller for managing {@link bham.team.domain.SearchEngine}.
 */
@RestController
@RequestMapping("/api/search-engines")
@Transactional
public class SearchEngineResource {

    private static final Logger LOG = LoggerFactory.getLogger(SearchEngineResource.class);

    private static final String ENTITY_NAME = "searchEngine";

    @Value("${jhipster.clientApp.name}")
    private String applicationName;

    private final SearchEngineRepository searchEngineRepository;

    private final SocietySearchService societySearchService;

    public SearchEngineResource(SearchEngineRepository searchEngineRepository, SocietySearchService societySearchService) {
        this.searchEngineRepository = searchEngineRepository;
        this.societySearchService = societySearchService;
    }

    /**
     * {@code POST  /search-engines} : Create a new searchEngine.
     *
     * @param searchEngine the searchEngine to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with body the new searchEngine, or with status {@code 400 (Bad Request)} if the searchEngine has already an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("")
    public ResponseEntity<SearchEngine> createSearchEngine(@Valid @RequestBody SearchEngine searchEngine) throws URISyntaxException {
        LOG.debug("REST request to save SearchEngine : {}", searchEngine);
        if (searchEngine.getId() != null) {
            throw new BadRequestAlertException("A new searchEngine cannot already have an ID", ENTITY_NAME, "idexists");
        }
        searchEngine = searchEngineRepository.save(searchEngine);
        return ResponseEntity.created(new URI("/api/search-engines/" + searchEngine.getId()))
            .headers(HeaderUtil.createEntityCreationAlert(applicationName, false, ENTITY_NAME, searchEngine.getId().toString()))
            .body(searchEngine);
    }

    /**
     * {@code PUT  /search-engines/:id} : Updates an existing searchEngine.
     *
     * @param id the id of the searchEngine to save.
     * @param searchEngine the searchEngine to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated searchEngine,
     * or with status {@code 400 (Bad Request)} if the searchEngine is not valid,
     * or with status {@code 500 (Internal Server Error)} if the searchEngine couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/{id}")
    public ResponseEntity<SearchEngine> updateSearchEngine(
        @PathVariable(value = "id", required = false) final Long id,
        @Valid @RequestBody SearchEngine searchEngine
    ) throws URISyntaxException {
        LOG.debug("REST request to update SearchEngine : {}, {}", id, searchEngine);
        if (searchEngine.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, searchEngine.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!searchEngineRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        searchEngine = searchEngineRepository.save(searchEngine);
        return ResponseEntity.ok()
            .headers(HeaderUtil.createEntityUpdateAlert(applicationName, false, ENTITY_NAME, searchEngine.getId().toString()))
            .body(searchEngine);
    }

    /**
     * {@code PATCH  /search-engines/:id} : Partial updates given fields of an existing searchEngine, field will ignore if it is null
     *
     * @param id the id of the searchEngine to save.
     * @param searchEngine the searchEngine to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated searchEngine,
     * or with status {@code 400 (Bad Request)} if the searchEngine is not valid,
     * or with status {@code 404 (Not Found)} if the searchEngine is not found,
     * or with status {@code 500 (Internal Server Error)} if the searchEngine couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/{id}", consumes = { "application/json", "application/merge-patch+json" })
    public ResponseEntity<SearchEngine> partialUpdateSearchEngine(
        @PathVariable(value = "id", required = false) final Long id,
        @NotNull @RequestBody SearchEngine searchEngine
    ) throws URISyntaxException {
        LOG.debug("REST request to partial update SearchEngine partially : {}, {}", id, searchEngine);
        if (searchEngine.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, searchEngine.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!searchEngineRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        Optional<SearchEngine> result = searchEngineRepository
            .findById(searchEngine.getId())
            .map(existingSearchEngine -> {
                if (searchEngine.getQuery() != null) {
                    existingSearchEngine.setQuery(searchEngine.getQuery());
                }
                if (searchEngine.getSearchTime() != null) {
                    existingSearchEngine.setSearchTime(searchEngine.getSearchTime());
                }
                if (searchEngine.getMatchedSociety() != null) {
                    existingSearchEngine.setMatchedSociety(searchEngine.getMatchedSociety());
                }
                if (searchEngine.getMatchedEvents() != null) {
                    existingSearchEngine.setMatchedEvents(searchEngine.getMatchedEvents());
                }

                return existingSearchEngine;
            })
            .map(searchEngineRepository::save);

        return ResponseUtil.wrapOrNotFound(
            result,
            HeaderUtil.createEntityUpdateAlert(applicationName, false, ENTITY_NAME, searchEngine.getId().toString())
        );
    }

    /**
     * {@code GET  /search-engines} : get all the searchEngines.
     *
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of searchEngines in body.
     */
    @GetMapping("")
    public List<SearchEngine> getAllSearchEngines() {
        LOG.debug("REST request to get all SearchEngines");
        return searchEngineRepository.findAll();
    }

    /**
     * {@code GET  /search-engines/:id} : get the "id" searchEngine.
     *
     * @param id the id of the searchEngine to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the searchEngine, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/{id}")
    public ResponseEntity<SearchEngine> getSearchEngine(@PathVariable("id") Long id) {
        LOG.debug("REST request to get SearchEngine : {}", id);
        Optional<SearchEngine> searchEngine = searchEngineRepository.findById(id);
        return ResponseUtil.wrapOrNotFound(searchEngine);
    }

    /**
     * {@code DELETE  /search-engines/:id} : delete the "id" searchEngine.
     *
     * @param id the id of the searchEngine to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteSearchEngine(@PathVariable("id") Long id) {
        LOG.debug("REST request to delete SearchEngine : {}", id);
        searchEngineRepository.deleteById(id);
        return ResponseEntity.noContent()
            .headers(HeaderUtil.createEntityDeletionAlert(applicationName, false, ENTITY_NAME, id.toString()))
            .build();
    }

    @GetMapping("/search")
    public List<SocietySearchResultDTO> searchSocieties(@RequestParam("q") String query) {
        return societySearchService.search(query);
    }

    /**
     * {@code POST /search-engines/quiz} : Search societies based on quiz tag IDs.
     *
     * @param tagIds the list of tag IDs selected in the quiz.
     * @return the {@link ResponseEntity} with the sorted list of matching societies.
     */
    @PostMapping("/quiz")
    public ResponseEntity<List<SocietySearchResultDTO>> searchSocietiesByQuizTags(@RequestBody List<Long> tagIds) {
        LOG.debug("REST request to search societies by quiz tag IDs: {}", tagIds);
        List<SocietySearchResultDTO> results = societySearchService.searchByQuizTags(tagIds);
        return ResponseEntity.ok(results);
    }
}
