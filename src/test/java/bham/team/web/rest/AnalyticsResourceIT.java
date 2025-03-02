package bham.team.web.rest;

import static bham.team.domain.AnalyticsAsserts.*;
import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.hasItem;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import bham.team.IntegrationTest;
import bham.team.domain.Analytics;
import bham.team.repository.AnalyticsRepository;
import bham.team.service.mapper.AnalyticsMapper;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.persistence.EntityManager;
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
 * Integration tests for the {@link AnalyticsResource} REST controller.
 */
@IntegrationTest
@AutoConfigureMockMvc
@WithMockUser
class AnalyticsResourceIT {

    private static final String ENTITY_API_URL = "/api/analytics";
    private static final String ENTITY_API_URL_ID = ENTITY_API_URL + "/{id}";

    @Autowired
    private ObjectMapper om;

    @Autowired
    private AnalyticsRepository analyticsRepository;

    @Autowired
    private AnalyticsMapper analyticsMapper;

    @Autowired
    private EntityManager em;

    @Autowired
    private MockMvc restAnalyticsMockMvc;

    private Analytics analytics;

    private Analytics insertedAnalytics;

    /**
     * Create an entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static Analytics createEntity() {
        return new Analytics();
    }

    /**
     * Create an updated entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static Analytics createUpdatedEntity() {
        return new Analytics();
    }

    @BeforeEach
    public void initTest() {
        analytics = createEntity();
    }

    @AfterEach
    public void cleanup() {
        if (insertedAnalytics != null) {
            analyticsRepository.delete(insertedAnalytics);
            insertedAnalytics = null;
        }
    }

    @Test
    @Transactional
    void getAllAnalytics() throws Exception {
        // Initialize the database
        insertedAnalytics = analyticsRepository.saveAndFlush(analytics);

        // Get all the analyticsList
        restAnalyticsMockMvc
            .perform(get(ENTITY_API_URL + "?sort=id,desc"))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.[*].id").value(hasItem(analytics.getId().intValue())));
    }

    @Test
    @Transactional
    void getAnalytics() throws Exception {
        // Initialize the database
        insertedAnalytics = analyticsRepository.saveAndFlush(analytics);

        // Get the analytics
        restAnalyticsMockMvc
            .perform(get(ENTITY_API_URL_ID, analytics.getId()))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.id").value(analytics.getId().intValue()));
    }

    @Test
    @Transactional
    void getNonExistingAnalytics() throws Exception {
        // Get the analytics
        restAnalyticsMockMvc.perform(get(ENTITY_API_URL_ID, Long.MAX_VALUE)).andExpect(status().isNotFound());
    }

    protected long getRepositoryCount() {
        return analyticsRepository.count();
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

    protected Analytics getPersistedAnalytics(Analytics analytics) {
        return analyticsRepository.findById(analytics.getId()).orElseThrow();
    }

    protected void assertPersistedAnalyticsToMatchAllProperties(Analytics expectedAnalytics) {
        assertAnalyticsAllPropertiesEquals(expectedAnalytics, getPersistedAnalytics(expectedAnalytics));
    }

    protected void assertPersistedAnalyticsToMatchUpdatableProperties(Analytics expectedAnalytics) {
        assertAnalyticsAllUpdatablePropertiesEquals(expectedAnalytics, getPersistedAnalytics(expectedAnalytics));
    }
}
