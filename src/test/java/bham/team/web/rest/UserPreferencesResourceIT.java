package bham.team.web.rest;

import static bham.team.domain.UserPreferencesAsserts.*;
import static bham.team.web.rest.TestUtil.createUpdateProxyForBean;
import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.hasItem;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import bham.team.IntegrationTest;
import bham.team.domain.UserPreferences;
import bham.team.repository.UserPreferencesRepository;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.persistence.EntityManager;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.Random;
import java.util.concurrent.atomic.AtomicLong;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.Pageable;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;

/**
 * Integration tests for the {@link UserPreferencesResource} REST controller.
 */
@IntegrationTest
@ExtendWith(MockitoExtension.class)
@AutoConfigureMockMvc
@WithMockUser
class UserPreferencesResourceIT {

    private static final Long DEFAULT_USER_ID = 1L;
    private static final Long UPDATED_USER_ID = 2L;

    private static final String DEFAULT_PREFERRED_CATEGORIES = "AAAAAAAAAA";
    private static final String UPDATED_PREFERRED_CATEGORIES = "BBBBBBBBBB";

    private static final String DEFAULT_EVENT_PREFERENCE = "AAAAAAAAAA";
    private static final String UPDATED_EVENT_PREFERENCE = "BBBBBBBBBB";

    private static final String DEFAULT_AVAILABLE_DAYS = "AAAAAAAAAA";
    private static final String UPDATED_AVAILABLE_DAYS = "BBBBBBBBBB";

    private static final String DEFAULT_SELECTION_FACTORS = "AAAAAAAAAA";
    private static final String UPDATED_SELECTION_FACTORS = "BBBBBBBBBB";

    private static final Instant DEFAULT_CREATED_AT = Instant.ofEpochMilli(0L);
    private static final Instant UPDATED_CREATED_AT = Instant.now().truncatedTo(ChronoUnit.MILLIS);

    private static final Instant DEFAULT_LAST_UPDATED_AT = Instant.ofEpochMilli(0L);
    private static final Instant UPDATED_LAST_UPDATED_AT = Instant.now().truncatedTo(ChronoUnit.MILLIS);

    private static final String ENTITY_API_URL = "/api/user-preferences";
    private static final String ENTITY_API_URL_ID = ENTITY_API_URL + "/{id}";

    private static Random random = new Random();
    private static AtomicLong longCount = new AtomicLong(random.nextInt() + (2 * Integer.MAX_VALUE));

    @Autowired
    private ObjectMapper om;

    @Autowired
    private UserPreferencesRepository userPreferencesRepository;

    @Mock
    private UserPreferencesRepository userPreferencesRepositoryMock;

    @Autowired
    private EntityManager em;

    @Autowired
    private MockMvc restUserPreferencesMockMvc;

    private UserPreferences userPreferences;

    private UserPreferences insertedUserPreferences;

    /**
     * Create an entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static UserPreferences createEntity() {
        return new UserPreferences()
            .userId(DEFAULT_USER_ID)
            .preferredCategories(DEFAULT_PREFERRED_CATEGORIES)
            .eventPreference(DEFAULT_EVENT_PREFERENCE)
            .availableDays(DEFAULT_AVAILABLE_DAYS)
            .selectionFactors(DEFAULT_SELECTION_FACTORS)
            .createdAt(DEFAULT_CREATED_AT)
            .lastUpdatedAt(DEFAULT_LAST_UPDATED_AT);
    }

    /**
     * Create an updated entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static UserPreferences createUpdatedEntity() {
        return new UserPreferences()
            .userId(UPDATED_USER_ID)
            .preferredCategories(UPDATED_PREFERRED_CATEGORIES)
            .eventPreference(UPDATED_EVENT_PREFERENCE)
            .availableDays(UPDATED_AVAILABLE_DAYS)
            .selectionFactors(UPDATED_SELECTION_FACTORS)
            .createdAt(UPDATED_CREATED_AT)
            .lastUpdatedAt(UPDATED_LAST_UPDATED_AT);
    }

    @BeforeEach
    public void initTest() {
        userPreferences = createEntity();
    }

    @AfterEach
    public void cleanup() {
        if (insertedUserPreferences != null) {
            userPreferencesRepository.delete(insertedUserPreferences);
            insertedUserPreferences = null;
        }
    }

    @Test
    @Transactional
    void createUserPreferences() throws Exception {
        long databaseSizeBeforeCreate = getRepositoryCount();
        // Create the UserPreferences
        var returnedUserPreferences = om.readValue(
            restUserPreferencesMockMvc
                .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(userPreferences)))
                .andExpect(status().isCreated())
                .andReturn()
                .getResponse()
                .getContentAsString(),
            UserPreferences.class
        );

        // Validate the UserPreferences in the database
        assertIncrementedRepositoryCount(databaseSizeBeforeCreate);
        assertUserPreferencesUpdatableFieldsEquals(returnedUserPreferences, getPersistedUserPreferences(returnedUserPreferences));

        insertedUserPreferences = returnedUserPreferences;
    }

    @Test
    @Transactional
    void createUserPreferencesWithExistingId() throws Exception {
        // Create the UserPreferences with an existing ID
        userPreferences.setId(1L);

        long databaseSizeBeforeCreate = getRepositoryCount();

        // An entity with an existing ID cannot be created, so this API call must fail
        restUserPreferencesMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(userPreferences)))
            .andExpect(status().isBadRequest());

        // Validate the UserPreferences in the database
        assertSameRepositoryCount(databaseSizeBeforeCreate);
    }

    @Test
    @Transactional
    void checkUserIdIsRequired() throws Exception {
        long databaseSizeBeforeTest = getRepositoryCount();
        // set the field null
        userPreferences.setUserId(null);

        // Create the UserPreferences, which fails.

        restUserPreferencesMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(userPreferences)))
            .andExpect(status().isBadRequest());

        assertSameRepositoryCount(databaseSizeBeforeTest);
    }

    @Test
    @Transactional
    void checkPreferredCategoriesIsRequired() throws Exception {
        long databaseSizeBeforeTest = getRepositoryCount();
        // set the field null
        userPreferences.setPreferredCategories(null);

        // Create the UserPreferences, which fails.

        restUserPreferencesMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(userPreferences)))
            .andExpect(status().isBadRequest());

        assertSameRepositoryCount(databaseSizeBeforeTest);
    }

    @Test
    @Transactional
    void checkEventPreferenceIsRequired() throws Exception {
        long databaseSizeBeforeTest = getRepositoryCount();
        // set the field null
        userPreferences.setEventPreference(null);

        // Create the UserPreferences, which fails.

        restUserPreferencesMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(userPreferences)))
            .andExpect(status().isBadRequest());

        assertSameRepositoryCount(databaseSizeBeforeTest);
    }

    @Test
    @Transactional
    void checkAvailableDaysIsRequired() throws Exception {
        long databaseSizeBeforeTest = getRepositoryCount();
        // set the field null
        userPreferences.setAvailableDays(null);

        // Create the UserPreferences, which fails.

        restUserPreferencesMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(userPreferences)))
            .andExpect(status().isBadRequest());

        assertSameRepositoryCount(databaseSizeBeforeTest);
    }

    @Test
    @Transactional
    void checkCreatedAtIsRequired() throws Exception {
        long databaseSizeBeforeTest = getRepositoryCount();
        // set the field null
        userPreferences.setCreatedAt(null);

        // Create the UserPreferences, which fails.

        restUserPreferencesMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(userPreferences)))
            .andExpect(status().isBadRequest());

        assertSameRepositoryCount(databaseSizeBeforeTest);
    }

    @Test
    @Transactional
    void getAllUserPreferences() throws Exception {
        // Initialize the database
        insertedUserPreferences = userPreferencesRepository.saveAndFlush(userPreferences);

        // Get all the userPreferencesList
        restUserPreferencesMockMvc
            .perform(get(ENTITY_API_URL + "?sort=id,desc"))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.[*].id").value(hasItem(userPreferences.getId().intValue())))
            .andExpect(jsonPath("$.[*].userId").value(hasItem(DEFAULT_USER_ID.intValue())))
            .andExpect(jsonPath("$.[*].preferredCategories").value(hasItem(DEFAULT_PREFERRED_CATEGORIES)))
            .andExpect(jsonPath("$.[*].eventPreference").value(hasItem(DEFAULT_EVENT_PREFERENCE)))
            .andExpect(jsonPath("$.[*].availableDays").value(hasItem(DEFAULT_AVAILABLE_DAYS)))
            .andExpect(jsonPath("$.[*].selectionFactors").value(hasItem(DEFAULT_SELECTION_FACTORS)))
            .andExpect(jsonPath("$.[*].createdAt").value(hasItem(DEFAULT_CREATED_AT.toString())))
            .andExpect(jsonPath("$.[*].lastUpdatedAt").value(hasItem(DEFAULT_LAST_UPDATED_AT.toString())));
    }

    @SuppressWarnings({ "unchecked" })
    void getAllUserPreferencesWithEagerRelationshipsIsEnabled() throws Exception {
        when(userPreferencesRepositoryMock.findAllWithEagerRelationships(any())).thenReturn(new PageImpl(new ArrayList<>()));

        restUserPreferencesMockMvc.perform(get(ENTITY_API_URL + "?eagerload=true")).andExpect(status().isOk());

        verify(userPreferencesRepositoryMock, times(1)).findAllWithEagerRelationships(any());
    }

    @SuppressWarnings({ "unchecked" })
    void getAllUserPreferencesWithEagerRelationshipsIsNotEnabled() throws Exception {
        when(userPreferencesRepositoryMock.findAllWithEagerRelationships(any())).thenReturn(new PageImpl(new ArrayList<>()));

        restUserPreferencesMockMvc.perform(get(ENTITY_API_URL + "?eagerload=false")).andExpect(status().isOk());
        verify(userPreferencesRepositoryMock, times(1)).findAll(any(Pageable.class));
    }

    @Test
    @Transactional
    void getUserPreferences() throws Exception {
        // Initialize the database
        insertedUserPreferences = userPreferencesRepository.saveAndFlush(userPreferences);

        // Get the userPreferences
        restUserPreferencesMockMvc
            .perform(get(ENTITY_API_URL_ID, userPreferences.getId()))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.id").value(userPreferences.getId().intValue()))
            .andExpect(jsonPath("$.userId").value(DEFAULT_USER_ID.intValue()))
            .andExpect(jsonPath("$.preferredCategories").value(DEFAULT_PREFERRED_CATEGORIES))
            .andExpect(jsonPath("$.eventPreference").value(DEFAULT_EVENT_PREFERENCE))
            .andExpect(jsonPath("$.availableDays").value(DEFAULT_AVAILABLE_DAYS))
            .andExpect(jsonPath("$.selectionFactors").value(DEFAULT_SELECTION_FACTORS))
            .andExpect(jsonPath("$.createdAt").value(DEFAULT_CREATED_AT.toString()))
            .andExpect(jsonPath("$.lastUpdatedAt").value(DEFAULT_LAST_UPDATED_AT.toString()));
    }

    @Test
    @Transactional
    void getNonExistingUserPreferences() throws Exception {
        // Get the userPreferences
        restUserPreferencesMockMvc.perform(get(ENTITY_API_URL_ID, Long.MAX_VALUE)).andExpect(status().isNotFound());
    }

    @Test
    @Transactional
    void putExistingUserPreferences() throws Exception {
        // Initialize the database
        insertedUserPreferences = userPreferencesRepository.saveAndFlush(userPreferences);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the userPreferences
        UserPreferences updatedUserPreferences = userPreferencesRepository.findById(userPreferences.getId()).orElseThrow();
        // Disconnect from session so that the updates on updatedUserPreferences are not directly saved in db
        em.detach(updatedUserPreferences);
        updatedUserPreferences
            .userId(UPDATED_USER_ID)
            .preferredCategories(UPDATED_PREFERRED_CATEGORIES)
            .eventPreference(UPDATED_EVENT_PREFERENCE)
            .availableDays(UPDATED_AVAILABLE_DAYS)
            .selectionFactors(UPDATED_SELECTION_FACTORS)
            .createdAt(UPDATED_CREATED_AT)
            .lastUpdatedAt(UPDATED_LAST_UPDATED_AT);

        restUserPreferencesMockMvc
            .perform(
                put(ENTITY_API_URL_ID, updatedUserPreferences.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(updatedUserPreferences))
            )
            .andExpect(status().isOk());

        // Validate the UserPreferences in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertPersistedUserPreferencesToMatchAllProperties(updatedUserPreferences);
    }

    @Test
    @Transactional
    void putNonExistingUserPreferences() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        userPreferences.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restUserPreferencesMockMvc
            .perform(
                put(ENTITY_API_URL_ID, userPreferences.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(userPreferences))
            )
            .andExpect(status().isBadRequest());

        // Validate the UserPreferences in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithIdMismatchUserPreferences() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        userPreferences.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restUserPreferencesMockMvc
            .perform(
                put(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(userPreferences))
            )
            .andExpect(status().isBadRequest());

        // Validate the UserPreferences in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithMissingIdPathParamUserPreferences() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        userPreferences.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restUserPreferencesMockMvc
            .perform(put(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(userPreferences)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the UserPreferences in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void partialUpdateUserPreferencesWithPatch() throws Exception {
        // Initialize the database
        insertedUserPreferences = userPreferencesRepository.saveAndFlush(userPreferences);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the userPreferences using partial update
        UserPreferences partialUpdatedUserPreferences = new UserPreferences();
        partialUpdatedUserPreferences.setId(userPreferences.getId());

        partialUpdatedUserPreferences
            .eventPreference(UPDATED_EVENT_PREFERENCE)
            .availableDays(UPDATED_AVAILABLE_DAYS)
            .createdAt(UPDATED_CREATED_AT);

        restUserPreferencesMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedUserPreferences.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedUserPreferences))
            )
            .andExpect(status().isOk());

        // Validate the UserPreferences in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertUserPreferencesUpdatableFieldsEquals(
            createUpdateProxyForBean(partialUpdatedUserPreferences, userPreferences),
            getPersistedUserPreferences(userPreferences)
        );
    }

    @Test
    @Transactional
    void fullUpdateUserPreferencesWithPatch() throws Exception {
        // Initialize the database
        insertedUserPreferences = userPreferencesRepository.saveAndFlush(userPreferences);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the userPreferences using partial update
        UserPreferences partialUpdatedUserPreferences = new UserPreferences();
        partialUpdatedUserPreferences.setId(userPreferences.getId());

        partialUpdatedUserPreferences
            .userId(UPDATED_USER_ID)
            .preferredCategories(UPDATED_PREFERRED_CATEGORIES)
            .eventPreference(UPDATED_EVENT_PREFERENCE)
            .availableDays(UPDATED_AVAILABLE_DAYS)
            .selectionFactors(UPDATED_SELECTION_FACTORS)
            .createdAt(UPDATED_CREATED_AT)
            .lastUpdatedAt(UPDATED_LAST_UPDATED_AT);

        restUserPreferencesMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedUserPreferences.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedUserPreferences))
            )
            .andExpect(status().isOk());

        // Validate the UserPreferences in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertUserPreferencesUpdatableFieldsEquals(
            partialUpdatedUserPreferences,
            getPersistedUserPreferences(partialUpdatedUserPreferences)
        );
    }

    @Test
    @Transactional
    void patchNonExistingUserPreferences() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        userPreferences.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restUserPreferencesMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, userPreferences.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(userPreferences))
            )
            .andExpect(status().isBadRequest());

        // Validate the UserPreferences in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithIdMismatchUserPreferences() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        userPreferences.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restUserPreferencesMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(userPreferences))
            )
            .andExpect(status().isBadRequest());

        // Validate the UserPreferences in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithMissingIdPathParamUserPreferences() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        userPreferences.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restUserPreferencesMockMvc
            .perform(patch(ENTITY_API_URL).contentType("application/merge-patch+json").content(om.writeValueAsBytes(userPreferences)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the UserPreferences in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void deleteUserPreferences() throws Exception {
        // Initialize the database
        insertedUserPreferences = userPreferencesRepository.saveAndFlush(userPreferences);

        long databaseSizeBeforeDelete = getRepositoryCount();

        // Delete the userPreferences
        restUserPreferencesMockMvc
            .perform(delete(ENTITY_API_URL_ID, userPreferences.getId()).accept(MediaType.APPLICATION_JSON))
            .andExpect(status().isNoContent());

        // Validate the database contains one less item
        assertDecrementedRepositoryCount(databaseSizeBeforeDelete);
    }

    protected long getRepositoryCount() {
        return userPreferencesRepository.count();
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

    protected UserPreferences getPersistedUserPreferences(UserPreferences userPreferences) {
        return userPreferencesRepository.findById(userPreferences.getId()).orElseThrow();
    }

    protected void assertPersistedUserPreferencesToMatchAllProperties(UserPreferences expectedUserPreferences) {
        assertUserPreferencesAllPropertiesEquals(expectedUserPreferences, getPersistedUserPreferences(expectedUserPreferences));
    }

    protected void assertPersistedUserPreferencesToMatchUpdatableProperties(UserPreferences expectedUserPreferences) {
        assertUserPreferencesAllUpdatablePropertiesEquals(expectedUserPreferences, getPersistedUserPreferences(expectedUserPreferences));
    }
}
