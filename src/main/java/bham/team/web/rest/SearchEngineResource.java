package bham.team.web.rest;

import bham.team.domain.SearchEngine;
import bham.team.repository.SearchEngineRepository;
import bham.team.service.SearchService;
import bham.team.service.dto.SearchResultDTO;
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

@RestController
@RequestMapping("/api/search-engines")
@Transactional
public class SearchEngineResource {

    private static final Logger LOG = LoggerFactory.getLogger(SearchEngineResource.class);
    private static final String ENTITY_NAME = "searchEngine";

    @Value("${jhipster.clientApp.name}")
    private String applicationName;

    private final SearchEngineRepository searchEngineRepository;
    private final SearchService searchService;

    public SearchEngineResource(SearchEngineRepository searchEngineRepository, SearchService searchService) {
        this.searchEngineRepository = searchEngineRepository;
        this.searchService = searchService;
    }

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

    @GetMapping("")
    public List<SearchEngine> getAllSearchEngines() {
        LOG.debug("REST request to get all SearchEngines");
        return searchEngineRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<SearchEngine> getSearchEngine(@PathVariable("id") Long id) {
        LOG.debug("REST request to get SearchEngine : {}", id);
        Optional<SearchEngine> searchEngine = searchEngineRepository.findById(id);
        return ResponseUtil.wrapOrNotFound(searchEngine);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteSearchEngine(@PathVariable("id") Long id) {
        LOG.debug("REST request to delete SearchEngine : {}", id);
        searchEngineRepository.deleteById(id);
        return ResponseEntity.noContent()
            .headers(HeaderUtil.createEntityDeletionAlert(applicationName, false, ENTITY_NAME, id.toString()))
            .build();
    }

    @GetMapping("/search")
    public ResponseEntity<List<SearchResultDTO>> searchSocieties(@RequestParam("q") String query) {
        LOG.debug("REST request to search societies with query: {}", query);
        List<SearchResultDTO> results = searchService.search(query);
        return ResponseEntity.ok(results);
    }

    @PostMapping("/quiz")
    public ResponseEntity<List<SearchResultDTO>> searchSocietiesByQuizTags(@RequestBody List<Long> tagIds) {
        LOG.debug("REST request to search societies by quiz tag IDs: {}", tagIds);
        List<SearchResultDTO> results = searchService.searchByQuizTags(tagIds);
        return ResponseEntity.ok(results);
    }

    /**
     * {@code GET /search-engines/societies} : Get all societies as search-style results.
     *
     * @return the {@link ResponseEntity} with the list of society-style SearchResultDTOs.
     */
    @GetMapping("/societies")
    public ResponseEntity<List<SearchResultDTO>> getAllSocietiesAsSearchResults() {
        LOG.debug("REST request to get all Societies as SearchResultDTOs");
        List<SearchResultDTO> results = searchService.getAllAsSearchResults();
        return ResponseEntity.ok(results);
    }

    /**
     * {@code GET /search-engines/events} : Get all events as search-style results.
     *
     * @return the {@link ResponseEntity} with the list of event-style SearchResultDTOs.
     */
    @GetMapping("/events")
    public ResponseEntity<List<SearchResultDTO>> getAllEventsAsSearchResults() {
        LOG.debug("REST request to get all Events as SearchResultDTOs");
        List<SearchResultDTO> results = searchService.getAllEventsAsSearchResults();
        return ResponseEntity.ok(results);
    }
}
