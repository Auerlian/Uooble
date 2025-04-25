package bham.team.web.rest;

import bham.team.service.SearchService;
import bham.team.service.dto.SearchResultDTO;
import java.util.List;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;
import tech.jhipster.web.util.PaginationUtil;

@RestController
@RequestMapping("/api/search-engines")
@Transactional
public class SearchEngineResource {

    private static final Logger LOG = LoggerFactory.getLogger(SearchEngineResource.class);

    @Value("${jhipster.clientApp.name}")
    private String applicationName;

    private final SearchService searchService;

    public SearchEngineResource(SearchService searchService) {
        this.searchService = searchService;
    }

    /**
     * {@code GET /query} : Performs a search based on query, filter, sort, and tag parameters.
     *
     * @param query the search term (optional).
     * @param filterType the type of results to filter by ("society", "event", "all") (optional).
     * @param sortBy the sorting criteria ("similarity", "date") (optional).
     * @param tagIds the list of tag IDs for quiz-based filtering (optional).
     * @param startDate the start date for date-based filtering (optional).
     * @param endDate the end date for date-based filtering (optional).
     * @param pageable the pagination information.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the page of search results in body.
     */
    @GetMapping("/query")
    public ResponseEntity<List<SearchResultDTO>> executeSearchQuery(
        @RequestParam(value = "q", required = false) String query,
        @RequestParam(value = "filterType", required = false, defaultValue = "all") String filterType,
        @RequestParam(value = "sortBy", required = false, defaultValue = "similarity") String sortBy,
        @RequestParam(value = "tagIds", required = false) List<Long> tagIds,
        @RequestParam(value = "startDate", required = false) String startDate,
        @RequestParam(value = "endDate", required = false) String endDate,
        Pageable pageable
    ) {
        LOG.debug(
            "REST request to execute search query: q={}, filterType={}, sortBy={}, tagIds={}, startDate={}, endDate={}, pageable={}",
            query,
            filterType,
            sortBy,
            tagIds,
            startDate,
            endDate,
            pageable
        );
        Page<SearchResultDTO> page = searchService.performSearchQuery(query, filterType, sortBy, tagIds, startDate, endDate, pageable);

        HttpHeaders headers = PaginationUtil.generatePaginationHttpHeaders(ServletUriComponentsBuilder.fromCurrentRequest(), page);

        return ResponseEntity.ok().headers(headers).body(page.getContent());
    }
    // --- Deprecated/Removed Endpoints ---
    // Consider adding @Deprecated annotation or removing these entirely

    /*
    @PostMapping("")
    public ResponseEntity<SearchEngine> createSearchEngine(...) { ... }

    @PutMapping("/{id}")
    public ResponseEntity<SearchEngine> updateSearchEngine(...) { ... }

    @PatchMapping(value = "/{id}", ...)
    public ResponseEntity<SearchEngine> partialUpdateSearchEngine(...) { ... }

    @GetMapping("")
    public List<SearchEngine> getAllSearchEngines() { ... }

    @GetMapping("/{id}")
    public ResponseEntity<SearchEngine> getSearchEngine(...) { ... }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteSearchEngine(...) { ... }

    @GetMapping("/search")
    public ResponseEntity<List<SearchResultDTO>> searchSocieties(@RequestParam("q") String query) {
        LOG.debug("REST request to search societies with query: {}", query);
        List<SearchResultDTO> results = searchService.search(query); // Now uses performSearchQuery
        return ResponseEntity.ok(results);
    }

    @PostMapping("/quiz")
    public ResponseEntity<List<SearchResultDTO>> searchSocietiesByQuizTags(@RequestBody List<Long> tagIds) {
        LOG.debug("REST request to search societies by quiz tag IDs: {}", tagIds);
        List<SearchResultDTO> results = searchService.searchByQuizTags(tagIds); // Now uses performSearchQuery
        return ResponseEntity.ok(results);
    }

    @GetMapping("/societies")
    public ResponseEntity<List<SearchResultDTO>> getAllSocietiesAsSearchResults() {
        LOG.debug("REST request to get all Societies as SearchResultDTOs");
        List<SearchResultDTO> results = searchService.getAllAsSearchResults(); // Now uses performSearchQuery
        return ResponseEntity.ok(results);
    }

    @GetMapping("/events")
    public ResponseEntity<List<SearchResultDTO>> getAllEventsAsSearchResults() {
        LOG.debug("REST request to get all Events as SearchResultDTOs");
        List<SearchResultDTO> results = searchService.getAllEventsAsSearchResults(); // Now uses performSearchQuery
        return ResponseEntity.ok(results);
    }
    */
}
