package bham.team.web.rest;

import static bham.team.domain.SocietyFeedbackAsserts.*;
import static bham.team.web.rest.TestUtil.createUpdateProxyForBean;
import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.hasItem;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import bham.team.IntegrationTest;
import bham.team.domain.SocietyFeedback;
import bham.team.repository.SocietyFeedbackRepository;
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
 * Integration tests for the {@link SocietyFeedbackResource} REST controller.
 */
@IntegrationTest
@AutoConfigureMockMvc
@WithMockUser
class SocietyFeedbackResourceIT {

    private static final String DEFAULT_COMMENT = "AAAAAAAAAA";
    private static final String UPDATED_COMMENT = "BBBBBBBBBB";

    private static final Float DEFAULT_RATING = 1F;
    private static final Float UPDATED_RATING = 2F;

    private static final Instant DEFAULT_CREATED_DATE = Instant.ofEpochMilli(0L);
    private static final Instant UPDATED_CREATED_DATE = Instant.now().truncatedTo(ChronoUnit.MILLIS);

    private static final String ENTITY_API_URL = "/api/society-feedbacks";
    private static final String ENTITY_API_URL_ID = ENTITY_API_URL + "/{id}";

    private static Random random = new Random();
    private static AtomicLong longCount = new AtomicLong(random.nextInt() + (2 * Integer.MAX_VALUE));

    @Autowired
    private ObjectMapper om;

    @Autowired
    private SocietyFeedbackRepository societyFeedbackRepository;

    @Autowired
    private EntityManager em;

    @Autowired
    private MockMvc restSocietyFeedbackMockMvc;

    private SocietyFeedback societyFeedback;

    private SocietyFeedback insertedSocietyFeedback;

    /**
     * Create an entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static SocietyFeedback createEntity() {
        return new SocietyFeedback().comment(DEFAULT_COMMENT).rating(DEFAULT_RATING).createdDate(DEFAULT_CREATED_DATE);
    }

    /**
     * Create an updated entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static SocietyFeedback createUpdatedEntity() {
        return new SocietyFeedback().comment(UPDATED_COMMENT).rating(UPDATED_RATING).createdDate(UPDATED_CREATED_DATE);
    }

    @BeforeEach
    public void initTest() {
        societyFeedback = createEntity();
    }

    @AfterEach
    public void cleanup() {
        if (insertedSocietyFeedback != null) {
            societyFeedbackRepository.delete(insertedSocietyFeedback);
            insertedSocietyFeedback = null;
        }
    }

    @Test
    @Transactional
    void createSocietyFeedback() throws Exception {
        long databaseSizeBeforeCreate = getRepositoryCount();
        // Create the SocietyFeedback
        var returnedSocietyFeedback = om.readValue(
            restSocietyFeedbackMockMvc
                .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(societyFeedback)))
                .andExpect(status().isCreated())
                .andReturn()
                .getResponse()
                .getContentAsString(),
            SocietyFeedback.class
        );

        // Validate the SocietyFeedback in the database
        assertIncrementedRepositoryCount(databaseSizeBeforeCreate);
        assertSocietyFeedbackUpdatableFieldsEquals(returnedSocietyFeedback, getPersistedSocietyFeedback(returnedSocietyFeedback));

        insertedSocietyFeedback = returnedSocietyFeedback;
    }

    @Test
    @Transactional
    void createSocietyFeedbackWithExistingId() throws Exception {
        // Create the SocietyFeedback with an existing ID
        societyFeedback.setId(1L);

        long databaseSizeBeforeCreate = getRepositoryCount();

        // An entity with an existing ID cannot be created, so this API call must fail
        restSocietyFeedbackMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(societyFeedback)))
            .andExpect(status().isBadRequest());

        // Validate the SocietyFeedback in the database
        assertSameRepositoryCount(databaseSizeBeforeCreate);
    }

    @Test
    @Transactional
    void checkRatingIsRequired() throws Exception {
        long databaseSizeBeforeTest = getRepositoryCount();
        // set the field null
        societyFeedback.setRating(null);

        // Create the SocietyFeedback, which fails.

        restSocietyFeedbackMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(societyFeedback)))
            .andExpect(status().isBadRequest());

        assertSameRepositoryCount(databaseSizeBeforeTest);
    }

    @Test
    @Transactional
    void getAllSocietyFeedbacks() throws Exception {
        // Initialize the database
        insertedSocietyFeedback = societyFeedbackRepository.saveAndFlush(societyFeedback);

        // Get all the societyFeedbackList
        restSocietyFeedbackMockMvc
            .perform(get(ENTITY_API_URL + "?sort=id,desc"))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.[*].id").value(hasItem(societyFeedback.getId().intValue())))
            .andExpect(jsonPath("$.[*].comment").value(hasItem(DEFAULT_COMMENT.toString())))
            .andExpect(jsonPath("$.[*].rating").value(hasItem(DEFAULT_RATING.doubleValue())))
            .andExpect(jsonPath("$.[*].createdDate").value(hasItem(DEFAULT_CREATED_DATE.toString())));
    }

    @Test
    @Transactional
    void getSocietyFeedback() throws Exception {
        // Initialize the database
        insertedSocietyFeedback = societyFeedbackRepository.saveAndFlush(societyFeedback);

        // Get the societyFeedback
        restSocietyFeedbackMockMvc
            .perform(get(ENTITY_API_URL_ID, societyFeedback.getId()))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.id").value(societyFeedback.getId().intValue()))
            .andExpect(jsonPath("$.comment").value(DEFAULT_COMMENT.toString()))
            .andExpect(jsonPath("$.rating").value(DEFAULT_RATING.doubleValue()))
            .andExpect(jsonPath("$.createdDate").value(DEFAULT_CREATED_DATE.toString()));
    }

    @Test
    @Transactional
    void getNonExistingSocietyFeedback() throws Exception {
        // Get the societyFeedback
        restSocietyFeedbackMockMvc.perform(get(ENTITY_API_URL_ID, Long.MAX_VALUE)).andExpect(status().isNotFound());
    }

    @Test
    @Transactional
    void putExistingSocietyFeedback() throws Exception {
        // Initialize the database
        insertedSocietyFeedback = societyFeedbackRepository.saveAndFlush(societyFeedback);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the societyFeedback
        SocietyFeedback updatedSocietyFeedback = societyFeedbackRepository.findById(societyFeedback.getId()).orElseThrow();
        // Disconnect from session so that the updates on updatedSocietyFeedback are not directly saved in db
        em.detach(updatedSocietyFeedback);
        updatedSocietyFeedback.comment(UPDATED_COMMENT).rating(UPDATED_RATING).createdDate(UPDATED_CREATED_DATE);

        restSocietyFeedbackMockMvc
            .perform(
                put(ENTITY_API_URL_ID, updatedSocietyFeedback.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(updatedSocietyFeedback))
            )
            .andExpect(status().isOk());

        // Validate the SocietyFeedback in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertPersistedSocietyFeedbackToMatchAllProperties(updatedSocietyFeedback);
    }

    @Test
    @Transactional
    void putNonExistingSocietyFeedback() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        societyFeedback.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restSocietyFeedbackMockMvc
            .perform(
                put(ENTITY_API_URL_ID, societyFeedback.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(societyFeedback))
            )
            .andExpect(status().isBadRequest());

        // Validate the SocietyFeedback in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithIdMismatchSocietyFeedback() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        societyFeedback.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restSocietyFeedbackMockMvc
            .perform(
                put(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(societyFeedback))
            )
            .andExpect(status().isBadRequest());

        // Validate the SocietyFeedback in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithMissingIdPathParamSocietyFeedback() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        societyFeedback.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restSocietyFeedbackMockMvc
            .perform(put(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(societyFeedback)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the SocietyFeedback in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void partialUpdateSocietyFeedbackWithPatch() throws Exception {
        // Initialize the database
        insertedSocietyFeedback = societyFeedbackRepository.saveAndFlush(societyFeedback);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the societyFeedback using partial update
        SocietyFeedback partialUpdatedSocietyFeedback = new SocietyFeedback();
        partialUpdatedSocietyFeedback.setId(societyFeedback.getId());

        partialUpdatedSocietyFeedback.comment(UPDATED_COMMENT).rating(UPDATED_RATING);

        restSocietyFeedbackMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedSocietyFeedback.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedSocietyFeedback))
            )
            .andExpect(status().isOk());

        // Validate the SocietyFeedback in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertSocietyFeedbackUpdatableFieldsEquals(
            createUpdateProxyForBean(partialUpdatedSocietyFeedback, societyFeedback),
            getPersistedSocietyFeedback(societyFeedback)
        );
    }

    @Test
    @Transactional
    void fullUpdateSocietyFeedbackWithPatch() throws Exception {
        // Initialize the database
        insertedSocietyFeedback = societyFeedbackRepository.saveAndFlush(societyFeedback);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the societyFeedback using partial update
        SocietyFeedback partialUpdatedSocietyFeedback = new SocietyFeedback();
        partialUpdatedSocietyFeedback.setId(societyFeedback.getId());

        partialUpdatedSocietyFeedback.comment(UPDATED_COMMENT).rating(UPDATED_RATING).createdDate(UPDATED_CREATED_DATE);

        restSocietyFeedbackMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedSocietyFeedback.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedSocietyFeedback))
            )
            .andExpect(status().isOk());

        // Validate the SocietyFeedback in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertSocietyFeedbackUpdatableFieldsEquals(
            partialUpdatedSocietyFeedback,
            getPersistedSocietyFeedback(partialUpdatedSocietyFeedback)
        );
    }

    @Test
    @Transactional
    void patchNonExistingSocietyFeedback() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        societyFeedback.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restSocietyFeedbackMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, societyFeedback.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(societyFeedback))
            )
            .andExpect(status().isBadRequest());

        // Validate the SocietyFeedback in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithIdMismatchSocietyFeedback() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        societyFeedback.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restSocietyFeedbackMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(societyFeedback))
            )
            .andExpect(status().isBadRequest());

        // Validate the SocietyFeedback in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithMissingIdPathParamSocietyFeedback() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        societyFeedback.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restSocietyFeedbackMockMvc
            .perform(patch(ENTITY_API_URL).contentType("application/merge-patch+json").content(om.writeValueAsBytes(societyFeedback)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the SocietyFeedback in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void deleteSocietyFeedback() throws Exception {
        // Initialize the database
        insertedSocietyFeedback = societyFeedbackRepository.saveAndFlush(societyFeedback);

        long databaseSizeBeforeDelete = getRepositoryCount();

        // Delete the societyFeedback
        restSocietyFeedbackMockMvc
            .perform(delete(ENTITY_API_URL_ID, societyFeedback.getId()).accept(MediaType.APPLICATION_JSON))
            .andExpect(status().isNoContent());

        // Validate the database contains one less item
        assertDecrementedRepositoryCount(databaseSizeBeforeDelete);
    }

    protected long getRepositoryCount() {
        return societyFeedbackRepository.count();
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

    protected SocietyFeedback getPersistedSocietyFeedback(SocietyFeedback societyFeedback) {
        return societyFeedbackRepository.findById(societyFeedback.getId()).orElseThrow();
    }

    protected void assertPersistedSocietyFeedbackToMatchAllProperties(SocietyFeedback expectedSocietyFeedback) {
        assertSocietyFeedbackAllPropertiesEquals(expectedSocietyFeedback, getPersistedSocietyFeedback(expectedSocietyFeedback));
    }

    protected void assertPersistedSocietyFeedbackToMatchUpdatableProperties(SocietyFeedback expectedSocietyFeedback) {
        assertSocietyFeedbackAllUpdatablePropertiesEquals(expectedSocietyFeedback, getPersistedSocietyFeedback(expectedSocietyFeedback));
    }
}
