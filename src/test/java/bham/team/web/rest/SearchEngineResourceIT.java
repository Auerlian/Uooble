package bham.team.web.rest;

import static bham.team.domain.SearchEngineAsserts.*;
import static bham.team.web.rest.TestUtil.createUpdateProxyForBean;
import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.hasItem;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import bham.team.IntegrationTest;
import bham.team.domain.SearchEngine;
import bham.team.repository.SearchEngineRepository;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.persistence.EntityManager;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.Random;
import java.util.concurrent.atomic.AtomicLong;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;

/**
 * Integration tests for the {@link SearchEngineResource} REST controller.
 */
@IntegrationTest
@AutoConfigureMockMvc
@WithMockUser
class SearchEngineResourceIT {

    private static final String DEFAULT_QUERY = "AAAAAAAAAA";
    private static final String UPDATED_QUERY = "BBBBBBBBBB";

    private static final Instant DEFAULT_SEARCH_TIME = Instant.ofEpochMilli(0L);
    private static final Instant UPDATED_SEARCH_TIME = Instant.now().truncatedTo(ChronoUnit.MILLIS);

    private static final String DEFAULT_MATCHED_SOCIETY = "AAAAAAAAAA";
    private static final String UPDATED_MATCHED_SOCIETY = "BBBBBBBBBB";

    private static final String DEFAULT_MATCHED_EVENTS = "AAAAAAAAAA";
    private static final String UPDATED_MATCHED_EVENTS = "BBBBBBBBBB";

    private static final String ENTITY_API_URL = "/api/search-engines";
    private static final String ENTITY_API_URL_ID = ENTITY_API_URL + "/{id}";

    private static Random random = new Random();
    private static AtomicLong longCount = new AtomicLong(random.nextInt() + (2 * Integer.MAX_VALUE));

    @Autowired
    private ObjectMapper om;

    @Autowired
    private SearchEngineRepository searchEngineRepository;

    @Autowired
    private EntityManager em;

    @Autowired
    private MockMvc restSearchEngineMockMvc;

    private SearchEngine searchEngine;

    private SearchEngine insertedSearchEngine;

    /**
     * Create an entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static SearchEngine createEntity() {
        return new SearchEngine()
            .query(DEFAULT_QUERY)
            .searchTime(DEFAULT_SEARCH_TIME)
            .matchedSociety(DEFAULT_MATCHED_SOCIETY)
            .matchedEvents(DEFAULT_MATCHED_EVENTS);
    }

    /**
     * Create an updated entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static SearchEngine createUpdatedEntity() {
        return new SearchEngine()
            .query(UPDATED_QUERY)
            .searchTime(UPDATED_SEARCH_TIME)
            .matchedSociety(UPDATED_MATCHED_SOCIETY)
            .matchedEvents(UPDATED_MATCHED_EVENTS);
    }

    @BeforeEach
    public void initTest() {
        searchEngine = createEntity();
    }

    @AfterEach
    public void cleanup() {
        if (insertedSearchEngine != null) {
            searchEngineRepository.delete(insertedSearchEngine);
            insertedSearchEngine = null;
        }
    }

    @Test
    @Transactional
    void createSearchEngine() throws Exception {
        long databaseSizeBeforeCreate = getRepositoryCount();
        // Create the SearchEngine
        var returnedSearchEngine = om.readValue(
            restSearchEngineMockMvc
                .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(searchEngine)))
                .andExpect(status().isCreated())
                .andReturn()
                .getResponse()
                .getContentAsString(),
            SearchEngine.class
        );

        // Validate the SearchEngine in the database
        assertIncrementedRepositoryCount(databaseSizeBeforeCreate);
        assertSearchEngineUpdatableFieldsEquals(returnedSearchEngine, getPersistedSearchEngine(returnedSearchEngine));

        insertedSearchEngine = returnedSearchEngine;
    }

    @Test
    @Transactional
    void createSearchEngineWithExistingId() throws Exception {
        // Create the SearchEngine with an existing ID
        searchEngine.setId(1L);

        long databaseSizeBeforeCreate = getRepositoryCount();

        // An entity with an existing ID cannot be created, so this API call must fail
        restSearchEngineMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(searchEngine)))
            .andExpect(status().isBadRequest());

        // Validate the SearchEngine in the database
        assertSameRepositoryCount(databaseSizeBeforeCreate);
    }

    @Test
    @Transactional
    void checkSearchTimeIsRequired() throws Exception {
        long databaseSizeBeforeTest = getRepositoryCount();
        // set the field null
        searchEngine.setSearchTime(null);

        // Create the SearchEngine, which fails.

        restSearchEngineMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(searchEngine)))
            .andExpect(status().isBadRequest());

        assertSameRepositoryCount(databaseSizeBeforeTest);
    }

    @Test
    @Transactional
    void getAllSearchEngines() throws Exception {
        // Initialize the database
        insertedSearchEngine = searchEngineRepository.saveAndFlush(searchEngine);

        // Get all the searchEngineList
        restSearchEngineMockMvc
            .perform(get(ENTITY_API_URL + "?sort=id,desc"))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.[*].id").value(hasItem(searchEngine.getId().intValue())))
            .andExpect(jsonPath("$.[*].query").value(hasItem(DEFAULT_QUERY.toString())))
            .andExpect(jsonPath("$.[*].searchTime").value(hasItem(DEFAULT_SEARCH_TIME.toString())))
            .andExpect(jsonPath("$.[*].matchedSociety").value(hasItem(DEFAULT_MATCHED_SOCIETY.toString())))
            .andExpect(jsonPath("$.[*].matchedEvents").value(hasItem(DEFAULT_MATCHED_EVENTS.toString())));
    }

    @Test
    @Transactional
    void getSearchEngine() throws Exception {
        // Initialize the database
        insertedSearchEngine = searchEngineRepository.saveAndFlush(searchEngine);

        // Get the searchEngine
        restSearchEngineMockMvc
            .perform(get(ENTITY_API_URL_ID, searchEngine.getId()))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.id").value(searchEngine.getId().intValue()))
            .andExpect(jsonPath("$.query").value(DEFAULT_QUERY.toString()))
            .andExpect(jsonPath("$.searchTime").value(DEFAULT_SEARCH_TIME.toString()))
            .andExpect(jsonPath("$.matchedSociety").value(DEFAULT_MATCHED_SOCIETY.toString()))
            .andExpect(jsonPath("$.matchedEvents").value(DEFAULT_MATCHED_EVENTS.toString()));
    }

    @Test
    @Transactional
    void getNonExistingSearchEngine() throws Exception {
        // Get the searchEngine
        restSearchEngineMockMvc.perform(get(ENTITY_API_URL_ID, Long.MAX_VALUE)).andExpect(status().isNotFound());
    }

    @Test
    @Transactional
    void putExistingSearchEngine() throws Exception {
        // Initialize the database
        insertedSearchEngine = searchEngineRepository.saveAndFlush(searchEngine);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the searchEngine
        SearchEngine updatedSearchEngine = searchEngineRepository.findById(searchEngine.getId()).orElseThrow();
        // Disconnect from session so that the updates on updatedSearchEngine are not directly saved in db
        em.detach(updatedSearchEngine);
        updatedSearchEngine
            .query(UPDATED_QUERY)
            .searchTime(UPDATED_SEARCH_TIME)
            .matchedSociety(UPDATED_MATCHED_SOCIETY)
            .matchedEvents(UPDATED_MATCHED_EVENTS);

        restSearchEngineMockMvc
            .perform(
                put(ENTITY_API_URL_ID, updatedSearchEngine.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(updatedSearchEngine))
            )
            .andExpect(status().isOk());

        // Validate the SearchEngine in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertPersistedSearchEngineToMatchAllProperties(updatedSearchEngine);
    }

    @Test
    @Transactional
    void putNonExistingSearchEngine() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        searchEngine.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restSearchEngineMockMvc
            .perform(
                put(ENTITY_API_URL_ID, searchEngine.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(searchEngine))
            )
            .andExpect(status().isBadRequest());

        // Validate the SearchEngine in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithIdMismatchSearchEngine() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        searchEngine.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restSearchEngineMockMvc
            .perform(
                put(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(searchEngine))
            )
            .andExpect(status().isBadRequest());

        // Validate the SearchEngine in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithMissingIdPathParamSearchEngine() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        searchEngine.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restSearchEngineMockMvc
            .perform(put(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(searchEngine)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the SearchEngine in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void partialUpdateSearchEngineWithPatch() throws Exception {
        // Initialize the database
        insertedSearchEngine = searchEngineRepository.saveAndFlush(searchEngine);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the searchEngine using partial update
        SearchEngine partialUpdatedSearchEngine = new SearchEngine();
        partialUpdatedSearchEngine.setId(searchEngine.getId());

        partialUpdatedSearchEngine
            .searchTime(UPDATED_SEARCH_TIME)
            .matchedSociety(UPDATED_MATCHED_SOCIETY)
            .matchedEvents(UPDATED_MATCHED_EVENTS);

        restSearchEngineMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedSearchEngine.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedSearchEngine))
            )
            .andExpect(status().isOk());

        // Validate the SearchEngine in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertSearchEngineUpdatableFieldsEquals(
            createUpdateProxyForBean(partialUpdatedSearchEngine, searchEngine),
            getPersistedSearchEngine(searchEngine)
        );
    }

    @Test
    @Transactional
    void fullUpdateSearchEngineWithPatch() throws Exception {
        // Initialize the database
        insertedSearchEngine = searchEngineRepository.saveAndFlush(searchEngine);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the searchEngine using partial update
        SearchEngine partialUpdatedSearchEngine = new SearchEngine();
        partialUpdatedSearchEngine.setId(searchEngine.getId());

        partialUpdatedSearchEngine
            .query(UPDATED_QUERY)
            .searchTime(UPDATED_SEARCH_TIME)
            .matchedSociety(UPDATED_MATCHED_SOCIETY)
            .matchedEvents(UPDATED_MATCHED_EVENTS);

        restSearchEngineMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedSearchEngine.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedSearchEngine))
            )
            .andExpect(status().isOk());

        // Validate the SearchEngine in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertSearchEngineUpdatableFieldsEquals(partialUpdatedSearchEngine, getPersistedSearchEngine(partialUpdatedSearchEngine));
    }

    @Test
    @Transactional
    void patchNonExistingSearchEngine() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        searchEngine.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restSearchEngineMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, searchEngine.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(searchEngine))
            )
            .andExpect(status().isBadRequest());

        // Validate the SearchEngine in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithIdMismatchSearchEngine() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        searchEngine.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restSearchEngineMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(searchEngine))
            )
            .andExpect(status().isBadRequest());

        // Validate the SearchEngine in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithMissingIdPathParamSearchEngine() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        searchEngine.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restSearchEngineMockMvc
            .perform(patch(ENTITY_API_URL).contentType("application/merge-patch+json").content(om.writeValueAsBytes(searchEngine)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the SearchEngine in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void deleteSearchEngine() throws Exception {
        // Initialize the database
        insertedSearchEngine = searchEngineRepository.saveAndFlush(searchEngine);

        long databaseSizeBeforeDelete = getRepositoryCount();

        // Delete the searchEngine
        restSearchEngineMockMvc
            .perform(delete(ENTITY_API_URL_ID, searchEngine.getId()).accept(MediaType.APPLICATION_JSON))
            .andExpect(status().isNoContent());

        // Validate the database contains one less item
        assertDecrementedRepositoryCount(databaseSizeBeforeDelete);
    }

    protected long getRepositoryCount() {
        return searchEngineRepository.count();
    }

    protected void assertIncrementedRepositoryCount(long countBefore) {
        assertThat(countBefore + 1).isEqualTo(getRepositoryCount());
    }

    protected void assertDecrementedRepositoryCount(long countBefore) {
        assertThat(countBefore - 1).isEqualTo(getRepositoryCount());
    }

    protected void assertSameRepositoryCount(long countBefore) {
        assertThat(countBefore).isEqualTo(getRepositoryCount());
    }

    protected SearchEngine getPersistedSearchEngine(SearchEngine searchEngine) {
        return searchEngineRepository.findById(searchEngine.getId()).orElseThrow();
    }

    protected void assertPersistedSearchEngineToMatchAllProperties(SearchEngine expectedSearchEngine) {
        assertSearchEngineAllPropertiesEquals(expectedSearchEngine, getPersistedSearchEngine(expectedSearchEngine));
    }

    protected void assertPersistedSearchEngineToMatchUpdatableProperties(SearchEngine expectedSearchEngine) {
        assertSearchEngineAllUpdatablePropertiesEquals(expectedSearchEngine, getPersistedSearchEngine(expectedSearchEngine));
    }
}
