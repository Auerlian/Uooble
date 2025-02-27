package bham.team.web.rest;

import static bham.team.domain.SocialMediaProfileAsserts.*;
import static bham.team.web.rest.TestUtil.createUpdateProxyForBean;
import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.hasItem;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import bham.team.IntegrationTest;
import bham.team.domain.SocialMediaProfile;
import bham.team.domain.enumeration.SocialMediaPlatform;
import bham.team.repository.SocialMediaProfileRepository;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.persistence.EntityManager;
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
 * Integration tests for the {@link SocialMediaProfileResource} REST controller.
 */
@IntegrationTest
@AutoConfigureMockMvc
@WithMockUser
class SocialMediaProfileResourceIT {

    private static final SocialMediaPlatform DEFAULT_TYPE = SocialMediaPlatform.DISCORD;
    private static final SocialMediaPlatform UPDATED_TYPE = SocialMediaPlatform.INSTAGRAM;

    private static final String DEFAULT_URL = "AAAAAAAAAA";
    private static final String UPDATED_URL = "BBBBBBBBBB";

    private static final String ENTITY_API_URL = "/api/social-media-profiles";
    private static final String ENTITY_API_URL_ID = ENTITY_API_URL + "/{id}";

    private static Random random = new Random();
    private static AtomicLong longCount = new AtomicLong(random.nextInt() + (2 * Integer.MAX_VALUE));

    @Autowired
    private ObjectMapper om;

    @Autowired
    private SocialMediaProfileRepository socialMediaProfileRepository;

    @Autowired
    private EntityManager em;

    @Autowired
    private MockMvc restSocialMediaProfileMockMvc;

    private SocialMediaProfile socialMediaProfile;

    private SocialMediaProfile insertedSocialMediaProfile;

    /**
     * Create an entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static SocialMediaProfile createEntity() {
        return new SocialMediaProfile().type(DEFAULT_TYPE).url(DEFAULT_URL);
    }

    /**
     * Create an updated entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static SocialMediaProfile createUpdatedEntity() {
        return new SocialMediaProfile().type(UPDATED_TYPE).url(UPDATED_URL);
    }

    @BeforeEach
    public void initTest() {
        socialMediaProfile = createEntity();
    }

    @AfterEach
    public void cleanup() {
        if (insertedSocialMediaProfile != null) {
            socialMediaProfileRepository.delete(insertedSocialMediaProfile);
            insertedSocialMediaProfile = null;
        }
    }

    @Test
    @Transactional
    void createSocialMediaProfile() throws Exception {
        long databaseSizeBeforeCreate = getRepositoryCount();
        // Create the SocialMediaProfile
        var returnedSocialMediaProfile = om.readValue(
            restSocialMediaProfileMockMvc
                .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(socialMediaProfile)))
                .andExpect(status().isCreated())
                .andReturn()
                .getResponse()
                .getContentAsString(),
            SocialMediaProfile.class
        );

        // Validate the SocialMediaProfile in the database
        assertIncrementedRepositoryCount(databaseSizeBeforeCreate);
        assertSocialMediaProfileUpdatableFieldsEquals(
            returnedSocialMediaProfile,
            getPersistedSocialMediaProfile(returnedSocialMediaProfile)
        );

        insertedSocialMediaProfile = returnedSocialMediaProfile;
    }

    @Test
    @Transactional
    void createSocialMediaProfileWithExistingId() throws Exception {
        // Create the SocialMediaProfile with an existing ID
        socialMediaProfile.setId(1L);

        long databaseSizeBeforeCreate = getRepositoryCount();

        // An entity with an existing ID cannot be created, so this API call must fail
        restSocialMediaProfileMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(socialMediaProfile)))
            .andExpect(status().isBadRequest());

        // Validate the SocialMediaProfile in the database
        assertSameRepositoryCount(databaseSizeBeforeCreate);
    }

    @Test
    @Transactional
    void checkTypeIsRequired() throws Exception {
        long databaseSizeBeforeTest = getRepositoryCount();
        // set the field null
        socialMediaProfile.setType(null);

        // Create the SocialMediaProfile, which fails.

        restSocialMediaProfileMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(socialMediaProfile)))
            .andExpect(status().isBadRequest());

        assertSameRepositoryCount(databaseSizeBeforeTest);
    }

    @Test
    @Transactional
    void checkUrlIsRequired() throws Exception {
        long databaseSizeBeforeTest = getRepositoryCount();
        // set the field null
        socialMediaProfile.setUrl(null);

        // Create the SocialMediaProfile, which fails.

        restSocialMediaProfileMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(socialMediaProfile)))
            .andExpect(status().isBadRequest());

        assertSameRepositoryCount(databaseSizeBeforeTest);
    }

    @Test
    @Transactional
    void getAllSocialMediaProfiles() throws Exception {
        // Initialize the database
        insertedSocialMediaProfile = socialMediaProfileRepository.saveAndFlush(socialMediaProfile);

        // Get all the socialMediaProfileList
        restSocialMediaProfileMockMvc
            .perform(get(ENTITY_API_URL + "?sort=id,desc"))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.[*].id").value(hasItem(socialMediaProfile.getId().intValue())))
            .andExpect(jsonPath("$.[*].type").value(hasItem(DEFAULT_TYPE.toString())))
            .andExpect(jsonPath("$.[*].url").value(hasItem(DEFAULT_URL)));
    }

    @Test
    @Transactional
    void getSocialMediaProfile() throws Exception {
        // Initialize the database
        insertedSocialMediaProfile = socialMediaProfileRepository.saveAndFlush(socialMediaProfile);

        // Get the socialMediaProfile
        restSocialMediaProfileMockMvc
            .perform(get(ENTITY_API_URL_ID, socialMediaProfile.getId()))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.id").value(socialMediaProfile.getId().intValue()))
            .andExpect(jsonPath("$.type").value(DEFAULT_TYPE.toString()))
            .andExpect(jsonPath("$.url").value(DEFAULT_URL));
    }

    @Test
    @Transactional
    void getNonExistingSocialMediaProfile() throws Exception {
        // Get the socialMediaProfile
        restSocialMediaProfileMockMvc.perform(get(ENTITY_API_URL_ID, Long.MAX_VALUE)).andExpect(status().isNotFound());
    }

    @Test
    @Transactional
    void putExistingSocialMediaProfile() throws Exception {
        // Initialize the database
        insertedSocialMediaProfile = socialMediaProfileRepository.saveAndFlush(socialMediaProfile);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the socialMediaProfile
        SocialMediaProfile updatedSocialMediaProfile = socialMediaProfileRepository.findById(socialMediaProfile.getId()).orElseThrow();
        // Disconnect from session so that the updates on updatedSocialMediaProfile are not directly saved in db
        em.detach(updatedSocialMediaProfile);
        updatedSocialMediaProfile.type(UPDATED_TYPE).url(UPDATED_URL);

        restSocialMediaProfileMockMvc
            .perform(
                put(ENTITY_API_URL_ID, updatedSocialMediaProfile.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(updatedSocialMediaProfile))
            )
            .andExpect(status().isOk());

        // Validate the SocialMediaProfile in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertPersistedSocialMediaProfileToMatchAllProperties(updatedSocialMediaProfile);
    }

    @Test
    @Transactional
    void putNonExistingSocialMediaProfile() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        socialMediaProfile.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restSocialMediaProfileMockMvc
            .perform(
                put(ENTITY_API_URL_ID, socialMediaProfile.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(socialMediaProfile))
            )
            .andExpect(status().isBadRequest());

        // Validate the SocialMediaProfile in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithIdMismatchSocialMediaProfile() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        socialMediaProfile.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restSocialMediaProfileMockMvc
            .perform(
                put(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(socialMediaProfile))
            )
            .andExpect(status().isBadRequest());

        // Validate the SocialMediaProfile in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithMissingIdPathParamSocialMediaProfile() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        socialMediaProfile.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restSocialMediaProfileMockMvc
            .perform(put(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(socialMediaProfile)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the SocialMediaProfile in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void partialUpdateSocialMediaProfileWithPatch() throws Exception {
        // Initialize the database
        insertedSocialMediaProfile = socialMediaProfileRepository.saveAndFlush(socialMediaProfile);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the socialMediaProfile using partial update
        SocialMediaProfile partialUpdatedSocialMediaProfile = new SocialMediaProfile();
        partialUpdatedSocialMediaProfile.setId(socialMediaProfile.getId());

        partialUpdatedSocialMediaProfile.type(UPDATED_TYPE).url(UPDATED_URL);

        restSocialMediaProfileMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedSocialMediaProfile.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedSocialMediaProfile))
            )
            .andExpect(status().isOk());

        // Validate the SocialMediaProfile in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertSocialMediaProfileUpdatableFieldsEquals(
            createUpdateProxyForBean(partialUpdatedSocialMediaProfile, socialMediaProfile),
            getPersistedSocialMediaProfile(socialMediaProfile)
        );
    }

    @Test
    @Transactional
    void fullUpdateSocialMediaProfileWithPatch() throws Exception {
        // Initialize the database
        insertedSocialMediaProfile = socialMediaProfileRepository.saveAndFlush(socialMediaProfile);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the socialMediaProfile using partial update
        SocialMediaProfile partialUpdatedSocialMediaProfile = new SocialMediaProfile();
        partialUpdatedSocialMediaProfile.setId(socialMediaProfile.getId());

        partialUpdatedSocialMediaProfile.type(UPDATED_TYPE).url(UPDATED_URL);

        restSocialMediaProfileMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedSocialMediaProfile.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedSocialMediaProfile))
            )
            .andExpect(status().isOk());

        // Validate the SocialMediaProfile in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertSocialMediaProfileUpdatableFieldsEquals(
            partialUpdatedSocialMediaProfile,
            getPersistedSocialMediaProfile(partialUpdatedSocialMediaProfile)
        );
    }

    @Test
    @Transactional
    void patchNonExistingSocialMediaProfile() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        socialMediaProfile.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restSocialMediaProfileMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, socialMediaProfile.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(socialMediaProfile))
            )
            .andExpect(status().isBadRequest());

        // Validate the SocialMediaProfile in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithIdMismatchSocialMediaProfile() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        socialMediaProfile.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restSocialMediaProfileMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(socialMediaProfile))
            )
            .andExpect(status().isBadRequest());

        // Validate the SocialMediaProfile in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithMissingIdPathParamSocialMediaProfile() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        socialMediaProfile.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restSocialMediaProfileMockMvc
            .perform(patch(ENTITY_API_URL).contentType("application/merge-patch+json").content(om.writeValueAsBytes(socialMediaProfile)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the SocialMediaProfile in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void deleteSocialMediaProfile() throws Exception {
        // Initialize the database
        insertedSocialMediaProfile = socialMediaProfileRepository.saveAndFlush(socialMediaProfile);

        long databaseSizeBeforeDelete = getRepositoryCount();

        // Delete the socialMediaProfile
        restSocialMediaProfileMockMvc
            .perform(delete(ENTITY_API_URL_ID, socialMediaProfile.getId()).accept(MediaType.APPLICATION_JSON))
            .andExpect(status().isNoContent());

        // Validate the database contains one less item
        assertDecrementedRepositoryCount(databaseSizeBeforeDelete);
    }

    protected long getRepositoryCount() {
        return socialMediaProfileRepository.count();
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

    protected SocialMediaProfile getPersistedSocialMediaProfile(SocialMediaProfile socialMediaProfile) {
        return socialMediaProfileRepository.findById(socialMediaProfile.getId()).orElseThrow();
    }

    protected void assertPersistedSocialMediaProfileToMatchAllProperties(SocialMediaProfile expectedSocialMediaProfile) {
        assertSocialMediaProfileAllPropertiesEquals(expectedSocialMediaProfile, getPersistedSocialMediaProfile(expectedSocialMediaProfile));
    }

    protected void assertPersistedSocialMediaProfileToMatchUpdatableProperties(SocialMediaProfile expectedSocialMediaProfile) {
        assertSocialMediaProfileAllUpdatablePropertiesEquals(
            expectedSocialMediaProfile,
            getPersistedSocialMediaProfile(expectedSocialMediaProfile)
        );
    }
}
