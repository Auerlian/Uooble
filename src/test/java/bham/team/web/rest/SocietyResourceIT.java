package bham.team.web.rest;

import static bham.team.domain.SocietyAsserts.*;
import static bham.team.web.rest.TestUtil.createUpdateProxyForBean;
import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.hasItem;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import bham.team.IntegrationTest;
import bham.team.domain.Society;
import bham.team.repository.SocietyRepository;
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
 * Integration tests for the {@link SocietyResource} REST controller.
 */
@IntegrationTest
@AutoConfigureMockMvc
@WithMockUser
class SocietyResourceIT {

    private static final Integer DEFAULT_SOCIETY_ID = 1;
    private static final Integer UPDATED_SOCIETY_ID = 2;

    private static final String DEFAULT_NAME = "AAAAAAAAAA";
    private static final String UPDATED_NAME = "BBBBBBBBBB";

    private static final String DEFAULT_DESCRIPTION = "AAAAAAAAAA";
    private static final String UPDATED_DESCRIPTION = "BBBBBBBBBB";

    private static final Instant DEFAULT_CREATED_AT = Instant.ofEpochMilli(0L);
    private static final Instant UPDATED_CREATED_AT = Instant.now().truncatedTo(ChronoUnit.MILLIS);

    private static final Instant DEFAULT_LAST_UPDATED_AT = Instant.ofEpochMilli(0L);
    private static final Instant UPDATED_LAST_UPDATED_AT = Instant.now().truncatedTo(ChronoUnit.MILLIS);

    private static final String ENTITY_API_URL = "/api/societies";
    private static final String ENTITY_API_URL_ID = ENTITY_API_URL + "/{id}";

    private static Random random = new Random();
    private static AtomicLong longCount = new AtomicLong(random.nextInt() + (2 * Integer.MAX_VALUE));

    @Autowired
    private ObjectMapper om;

    @Autowired
    private SocietyRepository societyRepository;

    @Autowired
    private EntityManager em;

    @Autowired
    private MockMvc restSocietyMockMvc;

    private Society society;

    private Society insertedSociety;

    /**
     * Create an entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static Society createEntity() {
        return new Society()
            .societyID(DEFAULT_SOCIETY_ID)
            .name(DEFAULT_NAME)
            .description(DEFAULT_DESCRIPTION)
            .createdAt(DEFAULT_CREATED_AT)
            .lastUpdatedAt(DEFAULT_LAST_UPDATED_AT);
    }

    /**
     * Create an updated entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static Society createUpdatedEntity() {
        return new Society()
            .societyID(UPDATED_SOCIETY_ID)
            .name(UPDATED_NAME)
            .description(UPDATED_DESCRIPTION)
            .createdAt(UPDATED_CREATED_AT)
            .lastUpdatedAt(UPDATED_LAST_UPDATED_AT);
    }

    @BeforeEach
    public void initTest() {
        society = createEntity();
    }

    @AfterEach
    public void cleanup() {
        if (insertedSociety != null) {
            societyRepository.delete(insertedSociety);
            insertedSociety = null;
        }
    }

    @Test
    @Transactional
    void createSociety() throws Exception {
        long databaseSizeBeforeCreate = getRepositoryCount();
        // Create the Society
        var returnedSociety = om.readValue(
            restSocietyMockMvc
                .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(society)))
                .andExpect(status().isCreated())
                .andReturn()
                .getResponse()
                .getContentAsString(),
            Society.class
        );

        // Validate the Society in the database
        assertIncrementedRepositoryCount(databaseSizeBeforeCreate);
        assertSocietyUpdatableFieldsEquals(returnedSociety, getPersistedSociety(returnedSociety));

        insertedSociety = returnedSociety;
    }

    @Test
    @Transactional
    void createSocietyWithExistingId() throws Exception {
        // Create the Society with an existing ID
        society.setId(1L);

        long databaseSizeBeforeCreate = getRepositoryCount();

        // An entity with an existing ID cannot be created, so this API call must fail
        restSocietyMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(society)))
            .andExpect(status().isBadRequest());

        // Validate the Society in the database
        assertSameRepositoryCount(databaseSizeBeforeCreate);
    }

    @Test
    @Transactional
    void checkSocietyIDIsRequired() throws Exception {
        long databaseSizeBeforeTest = getRepositoryCount();
        // set the field null
        society.setSocietyID(null);

        // Create the Society, which fails.

        restSocietyMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(society)))
            .andExpect(status().isBadRequest());

        assertSameRepositoryCount(databaseSizeBeforeTest);
    }

    @Test
    @Transactional
    void checkNameIsRequired() throws Exception {
        long databaseSizeBeforeTest = getRepositoryCount();
        // set the field null
        society.setName(null);

        // Create the Society, which fails.

        restSocietyMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(society)))
            .andExpect(status().isBadRequest());

        assertSameRepositoryCount(databaseSizeBeforeTest);
    }

    @Test
    @Transactional
    void checkCreatedAtIsRequired() throws Exception {
        long databaseSizeBeforeTest = getRepositoryCount();
        // set the field null
        society.setCreatedAt(null);

        // Create the Society, which fails.

        restSocietyMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(society)))
            .andExpect(status().isBadRequest());

        assertSameRepositoryCount(databaseSizeBeforeTest);
    }

    @Test
    @Transactional
    void getAllSocieties() throws Exception {
        // Initialize the database
        insertedSociety = societyRepository.saveAndFlush(society);

        // Get all the societyList
        restSocietyMockMvc
            .perform(get(ENTITY_API_URL + "?sort=id,desc"))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.[*].id").value(hasItem(society.getId().intValue())))
            .andExpect(jsonPath("$.[*].societyID").value(hasItem(DEFAULT_SOCIETY_ID)))
            .andExpect(jsonPath("$.[*].name").value(hasItem(DEFAULT_NAME)))
            .andExpect(jsonPath("$.[*].description").value(hasItem(DEFAULT_DESCRIPTION)))
            .andExpect(jsonPath("$.[*].createdAt").value(hasItem(DEFAULT_CREATED_AT.toString())))
            .andExpect(jsonPath("$.[*].lastUpdatedAt").value(hasItem(DEFAULT_LAST_UPDATED_AT.toString())));
    }

    @Test
    @Transactional
    void getSociety() throws Exception {
        // Initialize the database
        insertedSociety = societyRepository.saveAndFlush(society);

        // Get the society
        restSocietyMockMvc
            .perform(get(ENTITY_API_URL_ID, society.getId()))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.id").value(society.getId().intValue()))
            .andExpect(jsonPath("$.societyID").value(DEFAULT_SOCIETY_ID))
            .andExpect(jsonPath("$.name").value(DEFAULT_NAME))
            .andExpect(jsonPath("$.description").value(DEFAULT_DESCRIPTION))
            .andExpect(jsonPath("$.createdAt").value(DEFAULT_CREATED_AT.toString()))
            .andExpect(jsonPath("$.lastUpdatedAt").value(DEFAULT_LAST_UPDATED_AT.toString()));
    }

    @Test
    @Transactional
    void getNonExistingSociety() throws Exception {
        // Get the society
        restSocietyMockMvc.perform(get(ENTITY_API_URL_ID, Long.MAX_VALUE)).andExpect(status().isNotFound());
    }

    @Test
    @Transactional
    void putExistingSociety() throws Exception {
        // Initialize the database
        insertedSociety = societyRepository.saveAndFlush(society);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the society
        Society updatedSociety = societyRepository.findById(society.getId()).orElseThrow();
        // Disconnect from session so that the updates on updatedSociety are not directly saved in db
        em.detach(updatedSociety);
        updatedSociety
            .societyID(UPDATED_SOCIETY_ID)
            .name(UPDATED_NAME)
            .description(UPDATED_DESCRIPTION)
            .createdAt(UPDATED_CREATED_AT)
            .lastUpdatedAt(UPDATED_LAST_UPDATED_AT);

        restSocietyMockMvc
            .perform(
                put(ENTITY_API_URL_ID, updatedSociety.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(updatedSociety))
            )
            .andExpect(status().isOk());

        // Validate the Society in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertPersistedSocietyToMatchAllProperties(updatedSociety);
    }

    @Test
    @Transactional
    void putNonExistingSociety() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        society.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restSocietyMockMvc
            .perform(put(ENTITY_API_URL_ID, society.getId()).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(society)))
            .andExpect(status().isBadRequest());

        // Validate the Society in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithIdMismatchSociety() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        society.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restSocietyMockMvc
            .perform(
                put(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(society))
            )
            .andExpect(status().isBadRequest());

        // Validate the Society in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithMissingIdPathParamSociety() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        society.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restSocietyMockMvc
            .perform(put(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(society)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the Society in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void partialUpdateSocietyWithPatch() throws Exception {
        // Initialize the database
        insertedSociety = societyRepository.saveAndFlush(society);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the society using partial update
        Society partialUpdatedSociety = new Society();
        partialUpdatedSociety.setId(society.getId());

        partialUpdatedSociety.name(UPDATED_NAME).description(UPDATED_DESCRIPTION).lastUpdatedAt(UPDATED_LAST_UPDATED_AT);

        restSocietyMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedSociety.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedSociety))
            )
            .andExpect(status().isOk());

        // Validate the Society in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertSocietyUpdatableFieldsEquals(createUpdateProxyForBean(partialUpdatedSociety, society), getPersistedSociety(society));
    }

    @Test
    @Transactional
    void fullUpdateSocietyWithPatch() throws Exception {
        // Initialize the database
        insertedSociety = societyRepository.saveAndFlush(society);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the society using partial update
        Society partialUpdatedSociety = new Society();
        partialUpdatedSociety.setId(society.getId());

        partialUpdatedSociety
            .societyID(UPDATED_SOCIETY_ID)
            .name(UPDATED_NAME)
            .description(UPDATED_DESCRIPTION)
            .createdAt(UPDATED_CREATED_AT)
            .lastUpdatedAt(UPDATED_LAST_UPDATED_AT);

        restSocietyMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedSociety.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedSociety))
            )
            .andExpect(status().isOk());

        // Validate the Society in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertSocietyUpdatableFieldsEquals(partialUpdatedSociety, getPersistedSociety(partialUpdatedSociety));
    }

    @Test
    @Transactional
    void patchNonExistingSociety() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        society.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restSocietyMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, society.getId()).contentType("application/merge-patch+json").content(om.writeValueAsBytes(society))
            )
            .andExpect(status().isBadRequest());

        // Validate the Society in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithIdMismatchSociety() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        society.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restSocietyMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(society))
            )
            .andExpect(status().isBadRequest());

        // Validate the Society in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithMissingIdPathParamSociety() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        society.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restSocietyMockMvc
            .perform(patch(ENTITY_API_URL).contentType("application/merge-patch+json").content(om.writeValueAsBytes(society)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the Society in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void deleteSociety() throws Exception {
        // Initialize the database
        insertedSociety = societyRepository.saveAndFlush(society);

        long databaseSizeBeforeDelete = getRepositoryCount();

        // Delete the society
        restSocietyMockMvc
            .perform(delete(ENTITY_API_URL_ID, society.getId()).accept(MediaType.APPLICATION_JSON))
            .andExpect(status().isNoContent());

        // Validate the database contains one less item
        assertDecrementedRepositoryCount(databaseSizeBeforeDelete);
    }

    protected long getRepositoryCount() {
        return societyRepository.count();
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

    protected Society getPersistedSociety(Society society) {
        return societyRepository.findById(society.getId()).orElseThrow();
    }

    protected void assertPersistedSocietyToMatchAllProperties(Society expectedSociety) {
        assertSocietyAllPropertiesEquals(expectedSociety, getPersistedSociety(expectedSociety));
    }

    protected void assertPersistedSocietyToMatchUpdatableProperties(Society expectedSociety) {
        assertSocietyAllUpdatablePropertiesEquals(expectedSociety, getPersistedSociety(expectedSociety));
    }
}
