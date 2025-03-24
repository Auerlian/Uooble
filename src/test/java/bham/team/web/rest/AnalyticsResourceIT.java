package bham.team.web.rest;

import static bham.team.domain.AnalyticsAsserts.*;
import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.hasItem;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import bham.team.IntegrationTest;
import bham.team.domain.Analytics;
import bham.team.domain.Page;
import bham.team.domain.Session;
import bham.team.domain.Society;
import bham.team.domain.enumeration.DeviceType;
import bham.team.repository.AnalyticsRepository;
import bham.team.repository.PageRepository;
import bham.team.repository.SessionRepository;
import bham.team.repository.SocietyRepository;
import bham.team.service.dto.SessionTrackingDTO;
import bham.team.service.mapper.AnalyticsMapper;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.persistence.EntityManager;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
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
@WithMockUser(roles = "ADMIN")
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

    @Autowired
    private PageRepository pageRepository;

    @Autowired
    private SessionRepository sessionRepository;

    @Autowired
    private SocietyRepository societyRepository;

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

    @Test
    @Transactional
    void trackSession_validPageId_shouldReturnOk() throws Exception {
        Page page = new Page().pageURL("/test").title("Test Page");
        page = pageRepository.saveAndFlush(page);

        SessionTrackingDTO dto = new SessionTrackingDTO();
        dto.setPageId(page.getId());
        dto.setStartTime(Instant.now().minus(10, ChronoUnit.MINUTES));
        dto.setEndTime(Instant.now());
        dto.setBrowser("Chrome");
        dto.setDeviceType(DeviceType.DESKTOP);

        restAnalyticsMockMvc
            .perform(post("/api/analytics/session-track").contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsString(dto)))
            .andExpect(status().isOk());
    }

    @Test
    @Transactional
    void trackSession_invalidPageId_shouldReturnBadRequest() throws Exception {
        SessionTrackingDTO dto = new SessionTrackingDTO();
        dto.setPageId(999999L); // non-existent
        dto.setStartTime(Instant.now().minus(10, ChronoUnit.MINUTES));
        dto.setEndTime(Instant.now());
        dto.setBrowser("Firefox");
        dto.setDeviceType(DeviceType.MOBILE);

        restAnalyticsMockMvc
            .perform(post("/api/analytics/session-track").contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsString(dto)))
            .andExpect(status().isBadRequest());
    }

    @Test
    @Transactional
    void getSocietyStatistics_shouldReturnStats() throws Exception {
        Society society = new Society().title("Analytics Society").email("analytics@test.com").active(true);
        society = societyRepository.saveAndFlush(society);

        Page page = new Page().pageURL("/society").title("Society Page").society(society);
        page = pageRepository.saveAndFlush(page);

        Session session = new Session()
            .startTime(Instant.now().minus(30, ChronoUnit.MINUTES))
            .endTime(Instant.now())
            .browser("Chrome")
            .deviceType(DeviceType.DESKTOP)
            .page(page);
        sessionRepository.saveAndFlush(session);

        restAnalyticsMockMvc
            .perform(get("/api/analytics/society-statistics/{id}", society.getId()))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.averageTimeSpentSeconds").exists())
            .andExpect(jsonPath("$.last7DaysViews").isArray());
    }

    @Test
    @Transactional
    void getLeaderboardStatistics_shouldReturnTopSocieties() throws Exception {
        // Create 6 societies and add sessions to each
        for (int i = 0; i < 6; i++) {
            Society society = new Society().title("Society " + i).email("society" + i + "@test.com").active(true);
            society = societyRepository.saveAndFlush(society);

            Page page = new Page().pageURL("/page/" + i).title("Page " + i).society(society);
            page = pageRepository.saveAndFlush(page);

            int sessionCount = i + 1;
            for (int j = 0; j < sessionCount; j++) {
                Session session = new Session()
                    .startTime(Instant.now().minus(20 + j, ChronoUnit.MINUTES))
                    .endTime(Instant.now().minus(10 + j, ChronoUnit.MINUTES))
                    .browser("Edge")
                    .deviceType(DeviceType.DESKTOP)
                    .page(page);
                sessionRepository.saveAndFlush(session);
            }
        }

        restAnalyticsMockMvc
            .perform(get("/api/analytics/leaderboard-statistics"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.top5Societies").isArray())
            .andExpect(jsonPath("$.top5Societies.length()").value(5))
            .andExpect(jsonPath("$.other").exists())
            .andExpect(jsonPath("$.other.societyName").value("Other"))
            .andExpect(jsonPath("$.other.views").isNumber());
    }

    @Test
    @Transactional
    void getSiteWideStatistics_shouldReturnValidData() throws Exception {
        // Add dummy sessions for testing
        for (int i = 0; i < 3; i++) {
            Page page = new Page().pageURL("/sitewide-test/" + i).title("Sitewide Page " + i);
            page = pageRepository.saveAndFlush(page);

            Session session = new Session()
                .startTime(Instant.now().minus((i + 1), ChronoUnit.DAYS))
                .endTime(Instant.now().minus(i, ChronoUnit.DAYS))
                .browser(i % 2 == 0 ? "Chrome" : "Firefox")
                .deviceType(i % 2 == 0 ? DeviceType.DESKTOP : DeviceType.MOBILE)
                .ipAddress("192.168.0." + i)
                .page(page);
            sessionRepository.saveAndFlush(session);
        }

        restAnalyticsMockMvc
            .perform(get("/api/analytics/admin-statistics"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.browserDistribution.Chrome").exists())
            .andExpect(jsonPath("$.deviceDistribution.DESKTOP").exists())
            .andExpect(jsonPath("$.uniqueVisitorsLast7Days").isNumber())
            .andExpect(jsonPath("$.last7DaysViews").isArray());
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
