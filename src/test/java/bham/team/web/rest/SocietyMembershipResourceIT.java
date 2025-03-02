package bham.team.web.rest;

import static bham.team.domain.SocietyMembershipAsserts.*;
import static bham.team.web.rest.TestUtil.createUpdateProxyForBean;
import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.hasItem;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import bham.team.IntegrationTest;
import bham.team.domain.SocietyMembership;
import bham.team.domain.enumeration.UserSocietyAuthorityType;
import bham.team.repository.SocietyMembershipRepository;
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
 * Integration tests for the {@link SocietyMembershipResource} REST controller.
 */
@IntegrationTest
@AutoConfigureMockMvc
@WithMockUser
class SocietyMembershipResourceIT {

    private static final Instant DEFAULT_JOINING_TIME = Instant.ofEpochMilli(0L);
    private static final Instant UPDATED_JOINING_TIME = Instant.now().truncatedTo(ChronoUnit.MILLIS);

    private static final Boolean DEFAULT_MEMBERSHIP = false;
    private static final Boolean UPDATED_MEMBERSHIP = true;

    private static final UserSocietyAuthorityType DEFAULT_SOCIETYRANK = UserSocietyAuthorityType.NORMAL;
    private static final UserSocietyAuthorityType UPDATED_SOCIETYRANK = UserSocietyAuthorityType.ADMIN;

    private static final String ENTITY_API_URL = "/api/society-memberships";
    private static final String ENTITY_API_URL_ID = ENTITY_API_URL + "/{id}";

    private static Random random = new Random();
    private static AtomicLong longCount = new AtomicLong(random.nextInt() + (2 * Integer.MAX_VALUE));

    @Autowired
    private ObjectMapper om;

    @Autowired
    private SocietyMembershipRepository societyMembershipRepository;

    @Autowired
    private EntityManager em;

    @Autowired
    private MockMvc restSocietyMembershipMockMvc;

    private SocietyMembership societyMembership;

    private SocietyMembership insertedSocietyMembership;

    /**
     * Create an entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static SocietyMembership createEntity() {
        return new SocietyMembership().joiningTime(DEFAULT_JOINING_TIME).membership(DEFAULT_MEMBERSHIP).societyrank(DEFAULT_SOCIETYRANK);
    }

    /**
     * Create an updated entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static SocietyMembership createUpdatedEntity() {
        return new SocietyMembership().joiningTime(UPDATED_JOINING_TIME).membership(UPDATED_MEMBERSHIP).societyrank(UPDATED_SOCIETYRANK);
    }

    @BeforeEach
    public void initTest() {
        societyMembership = createEntity();
    }

    @AfterEach
    public void cleanup() {
        if (insertedSocietyMembership != null) {
            societyMembershipRepository.delete(insertedSocietyMembership);
            insertedSocietyMembership = null;
        }
    }

    @Test
    @Transactional
    void createSocietyMembership() throws Exception {
        long databaseSizeBeforeCreate = getRepositoryCount();
        // Create the SocietyMembership
        var returnedSocietyMembership = om.readValue(
            restSocietyMembershipMockMvc
                .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(societyMembership)))
                .andExpect(status().isCreated())
                .andReturn()
                .getResponse()
                .getContentAsString(),
            SocietyMembership.class
        );

        // Validate the SocietyMembership in the database
        assertIncrementedRepositoryCount(databaseSizeBeforeCreate);
        assertSocietyMembershipUpdatableFieldsEquals(returnedSocietyMembership, getPersistedSocietyMembership(returnedSocietyMembership));

        insertedSocietyMembership = returnedSocietyMembership;
    }

    @Test
    @Transactional
    void createSocietyMembershipWithExistingId() throws Exception {
        // Create the SocietyMembership with an existing ID
        societyMembership.setId(1L);

        long databaseSizeBeforeCreate = getRepositoryCount();

        // An entity with an existing ID cannot be created, so this API call must fail
        restSocietyMembershipMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(societyMembership)))
            .andExpect(status().isBadRequest());

        // Validate the SocietyMembership in the database
        assertSameRepositoryCount(databaseSizeBeforeCreate);
    }

    @Test
    @Transactional
    void checkSocietyrankIsRequired() throws Exception {
        long databaseSizeBeforeTest = getRepositoryCount();
        // set the field null
        societyMembership.setSocietyrank(null);

        // Create the SocietyMembership, which fails.

        restSocietyMembershipMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(societyMembership)))
            .andExpect(status().isBadRequest());

        assertSameRepositoryCount(databaseSizeBeforeTest);
    }

    @Test
    @Transactional
    void getAllSocietyMemberships() throws Exception {
        // Initialize the database
        insertedSocietyMembership = societyMembershipRepository.saveAndFlush(societyMembership);

        // Get all the societyMembershipList
        restSocietyMembershipMockMvc
            .perform(get(ENTITY_API_URL + "?sort=id,desc"))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.[*].id").value(hasItem(societyMembership.getId().intValue())))
            .andExpect(jsonPath("$.[*].joiningTime").value(hasItem(DEFAULT_JOINING_TIME.toString())))
            .andExpect(jsonPath("$.[*].membership").value(hasItem(DEFAULT_MEMBERSHIP.booleanValue())))
            .andExpect(jsonPath("$.[*].societyrank").value(hasItem(DEFAULT_SOCIETYRANK.toString())));
    }

    @Test
    @Transactional
    void getSocietyMembership() throws Exception {
        // Initialize the database
        insertedSocietyMembership = societyMembershipRepository.saveAndFlush(societyMembership);

        // Get the societyMembership
        restSocietyMembershipMockMvc
            .perform(get(ENTITY_API_URL_ID, societyMembership.getId()))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.id").value(societyMembership.getId().intValue()))
            .andExpect(jsonPath("$.joiningTime").value(DEFAULT_JOINING_TIME.toString()))
            .andExpect(jsonPath("$.membership").value(DEFAULT_MEMBERSHIP.booleanValue()))
            .andExpect(jsonPath("$.societyrank").value(DEFAULT_SOCIETYRANK.toString()));
    }

    @Test
    @Transactional
    void getNonExistingSocietyMembership() throws Exception {
        // Get the societyMembership
        restSocietyMembershipMockMvc.perform(get(ENTITY_API_URL_ID, Long.MAX_VALUE)).andExpect(status().isNotFound());
    }

    @Test
    @Transactional
    void putExistingSocietyMembership() throws Exception {
        // Initialize the database
        insertedSocietyMembership = societyMembershipRepository.saveAndFlush(societyMembership);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the societyMembership
        SocietyMembership updatedSocietyMembership = societyMembershipRepository.findById(societyMembership.getId()).orElseThrow();
        // Disconnect from session so that the updates on updatedSocietyMembership are not directly saved in db
        em.detach(updatedSocietyMembership);
        updatedSocietyMembership.joiningTime(UPDATED_JOINING_TIME).membership(UPDATED_MEMBERSHIP).societyrank(UPDATED_SOCIETYRANK);

        restSocietyMembershipMockMvc
            .perform(
                put(ENTITY_API_URL_ID, updatedSocietyMembership.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(updatedSocietyMembership))
            )
            .andExpect(status().isOk());

        // Validate the SocietyMembership in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertPersistedSocietyMembershipToMatchAllProperties(updatedSocietyMembership);
    }

    @Test
    @Transactional
    void putNonExistingSocietyMembership() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        societyMembership.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restSocietyMembershipMockMvc
            .perform(
                put(ENTITY_API_URL_ID, societyMembership.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(societyMembership))
            )
            .andExpect(status().isBadRequest());

        // Validate the SocietyMembership in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithIdMismatchSocietyMembership() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        societyMembership.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restSocietyMembershipMockMvc
            .perform(
                put(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(societyMembership))
            )
            .andExpect(status().isBadRequest());

        // Validate the SocietyMembership in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithMissingIdPathParamSocietyMembership() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        societyMembership.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restSocietyMembershipMockMvc
            .perform(put(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(societyMembership)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the SocietyMembership in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void partialUpdateSocietyMembershipWithPatch() throws Exception {
        // Initialize the database
        insertedSocietyMembership = societyMembershipRepository.saveAndFlush(societyMembership);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the societyMembership using partial update
        SocietyMembership partialUpdatedSocietyMembership = new SocietyMembership();
        partialUpdatedSocietyMembership.setId(societyMembership.getId());

        partialUpdatedSocietyMembership.joiningTime(UPDATED_JOINING_TIME).membership(UPDATED_MEMBERSHIP).societyrank(UPDATED_SOCIETYRANK);

        restSocietyMembershipMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedSocietyMembership.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedSocietyMembership))
            )
            .andExpect(status().isOk());

        // Validate the SocietyMembership in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertSocietyMembershipUpdatableFieldsEquals(
            createUpdateProxyForBean(partialUpdatedSocietyMembership, societyMembership),
            getPersistedSocietyMembership(societyMembership)
        );
    }

    @Test
    @Transactional
    void fullUpdateSocietyMembershipWithPatch() throws Exception {
        // Initialize the database
        insertedSocietyMembership = societyMembershipRepository.saveAndFlush(societyMembership);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the societyMembership using partial update
        SocietyMembership partialUpdatedSocietyMembership = new SocietyMembership();
        partialUpdatedSocietyMembership.setId(societyMembership.getId());

        partialUpdatedSocietyMembership.joiningTime(UPDATED_JOINING_TIME).membership(UPDATED_MEMBERSHIP).societyrank(UPDATED_SOCIETYRANK);

        restSocietyMembershipMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedSocietyMembership.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedSocietyMembership))
            )
            .andExpect(status().isOk());

        // Validate the SocietyMembership in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertSocietyMembershipUpdatableFieldsEquals(
            partialUpdatedSocietyMembership,
            getPersistedSocietyMembership(partialUpdatedSocietyMembership)
        );
    }

    @Test
    @Transactional
    void patchNonExistingSocietyMembership() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        societyMembership.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restSocietyMembershipMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, societyMembership.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(societyMembership))
            )
            .andExpect(status().isBadRequest());

        // Validate the SocietyMembership in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithIdMismatchSocietyMembership() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        societyMembership.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restSocietyMembershipMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(societyMembership))
            )
            .andExpect(status().isBadRequest());

        // Validate the SocietyMembership in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithMissingIdPathParamSocietyMembership() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        societyMembership.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restSocietyMembershipMockMvc
            .perform(patch(ENTITY_API_URL).contentType("application/merge-patch+json").content(om.writeValueAsBytes(societyMembership)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the SocietyMembership in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void deleteSocietyMembership() throws Exception {
        // Initialize the database
        insertedSocietyMembership = societyMembershipRepository.saveAndFlush(societyMembership);

        long databaseSizeBeforeDelete = getRepositoryCount();

        // Delete the societyMembership
        restSocietyMembershipMockMvc
            .perform(delete(ENTITY_API_URL_ID, societyMembership.getId()).accept(MediaType.APPLICATION_JSON))
            .andExpect(status().isNoContent());

        // Validate the database contains one less item
        assertDecrementedRepositoryCount(databaseSizeBeforeDelete);
    }

    protected long getRepositoryCount() {
        return societyMembershipRepository.count();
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

    protected SocietyMembership getPersistedSocietyMembership(SocietyMembership societyMembership) {
        return societyMembershipRepository.findById(societyMembership.getId()).orElseThrow();
    }

    protected void assertPersistedSocietyMembershipToMatchAllProperties(SocietyMembership expectedSocietyMembership) {
        assertSocietyMembershipAllPropertiesEquals(expectedSocietyMembership, getPersistedSocietyMembership(expectedSocietyMembership));
    }

    protected void assertPersistedSocietyMembershipToMatchUpdatableProperties(SocietyMembership expectedSocietyMembership) {
        assertSocietyMembershipAllUpdatablePropertiesEquals(
            expectedSocietyMembership,
            getPersistedSocietyMembership(expectedSocietyMembership)
        );
    }
}
