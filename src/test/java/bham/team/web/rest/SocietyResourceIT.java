package bham.team.web.rest;

import static bham.team.domain.SocietyAsserts.*;
import static bham.team.web.rest.TestUtil.createUpdateProxyForBean;
import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.hasItem;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import bham.team.IntegrationTest;
import bham.team.domain.Society;
import bham.team.domain.enumeration.SocietyCategory;
import bham.team.repository.SocietyRepository;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.persistence.EntityManager;
import java.util.ArrayList;
import java.util.Base64;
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
 * Integration tests for the {@link SocietyResource} REST controller.
 */
@IntegrationTest
@ExtendWith(MockitoExtension.class)
@AutoConfigureMockMvc
@WithMockUser
class SocietyResourceIT {

    private static final String DEFAULT_TITLE = "AAAAAAAAAA";
    private static final String UPDATED_TITLE = "BBBBBBBBBB";

    private static final String DEFAULT_TAGLINE = "AAAAAAAAAA";
    private static final String UPDATED_TAGLINE = "BBBBBBBBBB";

    private static final String DEFAULT_DESCRIPTION = "AAAAAAAAAA";
    private static final String UPDATED_DESCRIPTION = "BBBBBBBBBB";

    private static final String DEFAULT_EMAIL = "AAAAAAAAAA";
    private static final String UPDATED_EMAIL = "BBBBBBBBBB";

    private static final byte[] DEFAULT_LOGO = TestUtil.createByteArray(1, "0");
    private static final byte[] UPDATED_LOGO = TestUtil.createByteArray(1, "1");
    private static final String DEFAULT_LOGO_CONTENT_TYPE = "image/jpg";
    private static final String UPDATED_LOGO_CONTENT_TYPE = "image/png";

    private static final byte[] DEFAULT_SOCIETY_PICTURE = TestUtil.createByteArray(1, "0");
    private static final byte[] UPDATED_SOCIETY_PICTURE = TestUtil.createByteArray(1, "1");
    private static final String DEFAULT_SOCIETY_PICTURE_CONTENT_TYPE = "image/jpg";
    private static final String UPDATED_SOCIETY_PICTURE_CONTENT_TYPE = "image/png";

    private static final String DEFAULT_SEARCH_INFO = "AAAAAAAAAA";
    private static final String UPDATED_SEARCH_INFO = "BBBBBBBBBB";

    private static final String DEFAULT_WEBSITE = "AAAAAAAAAA";
    private static final String UPDATED_WEBSITE = "BBBBBBBBBB";

    private static final Boolean DEFAULT_ACTIVE = false;
    private static final Boolean UPDATED_ACTIVE = true;

    private static final Float DEFAULT_RATING_AVERAGE = 1F;
    private static final Float UPDATED_RATING_AVERAGE = 2F;

    private static final SocietyCategory DEFAULT_CATEGORY = SocietyCategory.ACADEMIC;
    private static final SocietyCategory UPDATED_CATEGORY = SocietyCategory.SPORTS;

    private static final String DEFAULT_KEYWORDS = "AAAAAAAAAA";
    private static final String UPDATED_KEYWORDS = "BBBBBBBBBB";

    private static final String ENTITY_API_URL = "/api/societies";
    private static final String ENTITY_API_URL_ID = ENTITY_API_URL + "/{id}";

    private static Random random = new Random();
    private static AtomicLong longCount = new AtomicLong(random.nextInt() + (2 * Integer.MAX_VALUE));

    @Autowired
    private ObjectMapper om;

    @Autowired
    private SocietyRepository societyRepository;

    @Mock
    private SocietyRepository societyRepositoryMock;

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
            .title(DEFAULT_TITLE)
            .tagline(DEFAULT_TAGLINE)
            .description(DEFAULT_DESCRIPTION)
            .email(DEFAULT_EMAIL)
            .logo(DEFAULT_LOGO)
            .logoContentType(DEFAULT_LOGO_CONTENT_TYPE)
            .societyPicture(DEFAULT_SOCIETY_PICTURE)
            .societyPictureContentType(DEFAULT_SOCIETY_PICTURE_CONTENT_TYPE)
            .searchInfo(DEFAULT_SEARCH_INFO)
            .website(DEFAULT_WEBSITE)
            .active(DEFAULT_ACTIVE)
            .ratingAverage(DEFAULT_RATING_AVERAGE)
            .category(DEFAULT_CATEGORY)
            .keywords(DEFAULT_KEYWORDS);
    }

    /**
     * Create an updated entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static Society createUpdatedEntity() {
        return new Society()
            .title(UPDATED_TITLE)
            .tagline(UPDATED_TAGLINE)
            .description(UPDATED_DESCRIPTION)
            .email(UPDATED_EMAIL)
            .logo(UPDATED_LOGO)
            .logoContentType(UPDATED_LOGO_CONTENT_TYPE)
            .societyPicture(UPDATED_SOCIETY_PICTURE)
            .societyPictureContentType(UPDATED_SOCIETY_PICTURE_CONTENT_TYPE)
            .searchInfo(UPDATED_SEARCH_INFO)
            .website(UPDATED_WEBSITE)
            .active(UPDATED_ACTIVE)
            .ratingAverage(UPDATED_RATING_AVERAGE)
            .category(UPDATED_CATEGORY)
            .keywords(UPDATED_KEYWORDS);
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
    void checkTitleIsRequired() throws Exception {
        long databaseSizeBeforeTest = getRepositoryCount();
        // set the field null
        society.setTitle(null);

        // Create the Society, which fails.

        restSocietyMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(society)))
            .andExpect(status().isBadRequest());

        assertSameRepositoryCount(databaseSizeBeforeTest);
    }

    @Test
    @Transactional
    void checkEmailIsRequired() throws Exception {
        long databaseSizeBeforeTest = getRepositoryCount();
        // set the field null
        society.setEmail(null);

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
            .andExpect(jsonPath("$.[*].title").value(hasItem(DEFAULT_TITLE)))
            .andExpect(jsonPath("$.[*].tagline").value(hasItem(DEFAULT_TAGLINE)))
            .andExpect(jsonPath("$.[*].description").value(hasItem(DEFAULT_DESCRIPTION.toString())))
            .andExpect(jsonPath("$.[*].email").value(hasItem(DEFAULT_EMAIL)))
            .andExpect(jsonPath("$.[*].logoContentType").value(hasItem(DEFAULT_LOGO_CONTENT_TYPE)))
            .andExpect(jsonPath("$.[*].logo").value(hasItem(Base64.getEncoder().encodeToString(DEFAULT_LOGO))))
            .andExpect(jsonPath("$.[*].societyPictureContentType").value(hasItem(DEFAULT_SOCIETY_PICTURE_CONTENT_TYPE)))
            .andExpect(jsonPath("$.[*].societyPicture").value(hasItem(Base64.getEncoder().encodeToString(DEFAULT_SOCIETY_PICTURE))))
            .andExpect(jsonPath("$.[*].searchInfo").value(hasItem(DEFAULT_SEARCH_INFO)))
            .andExpect(jsonPath("$.[*].website").value(hasItem(DEFAULT_WEBSITE)))
            .andExpect(jsonPath("$.[*].active").value(hasItem(DEFAULT_ACTIVE.booleanValue())))
            .andExpect(jsonPath("$.[*].ratingAverage").value(hasItem(DEFAULT_RATING_AVERAGE.doubleValue())))
            .andExpect(jsonPath("$.[*].category").value(hasItem(DEFAULT_CATEGORY.toString())))
            .andExpect(jsonPath("$.[*].keywords").value(hasItem(DEFAULT_KEYWORDS.toString())));
    }

    @SuppressWarnings({ "unchecked" })
    void getAllSocietiesWithEagerRelationshipsIsEnabled() throws Exception {
        when(societyRepositoryMock.findAllWithEagerRelationships(any())).thenReturn(new PageImpl(new ArrayList<>()));

        restSocietyMockMvc.perform(get(ENTITY_API_URL + "?eagerload=true")).andExpect(status().isOk());

        verify(societyRepositoryMock, times(1)).findAllWithEagerRelationships(any());
    }

    @SuppressWarnings({ "unchecked" })
    void getAllSocietiesWithEagerRelationshipsIsNotEnabled() throws Exception {
        when(societyRepositoryMock.findAllWithEagerRelationships(any())).thenReturn(new PageImpl(new ArrayList<>()));

        restSocietyMockMvc.perform(get(ENTITY_API_URL + "?eagerload=false")).andExpect(status().isOk());
        verify(societyRepositoryMock, times(1)).findAll(any(Pageable.class));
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
            .andExpect(jsonPath("$.title").value(DEFAULT_TITLE))
            .andExpect(jsonPath("$.tagline").value(DEFAULT_TAGLINE))
            .andExpect(jsonPath("$.description").value(DEFAULT_DESCRIPTION.toString()))
            .andExpect(jsonPath("$.email").value(DEFAULT_EMAIL))
            .andExpect(jsonPath("$.logoContentType").value(DEFAULT_LOGO_CONTENT_TYPE))
            .andExpect(jsonPath("$.logo").value(Base64.getEncoder().encodeToString(DEFAULT_LOGO)))
            .andExpect(jsonPath("$.societyPictureContentType").value(DEFAULT_SOCIETY_PICTURE_CONTENT_TYPE))
            .andExpect(jsonPath("$.societyPicture").value(Base64.getEncoder().encodeToString(DEFAULT_SOCIETY_PICTURE)))
            .andExpect(jsonPath("$.searchInfo").value(DEFAULT_SEARCH_INFO))
            .andExpect(jsonPath("$.website").value(DEFAULT_WEBSITE))
            .andExpect(jsonPath("$.active").value(DEFAULT_ACTIVE.booleanValue()))
            .andExpect(jsonPath("$.ratingAverage").value(DEFAULT_RATING_AVERAGE.doubleValue()))
            .andExpect(jsonPath("$.category").value(DEFAULT_CATEGORY.toString()))
            .andExpect(jsonPath("$.keywords").value(DEFAULT_KEYWORDS.toString()));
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
            .title(UPDATED_TITLE)
            .tagline(UPDATED_TAGLINE)
            .description(UPDATED_DESCRIPTION)
            .email(UPDATED_EMAIL)
            .logo(UPDATED_LOGO)
            .logoContentType(UPDATED_LOGO_CONTENT_TYPE)
            .societyPicture(UPDATED_SOCIETY_PICTURE)
            .societyPictureContentType(UPDATED_SOCIETY_PICTURE_CONTENT_TYPE)
            .searchInfo(UPDATED_SEARCH_INFO)
            .website(UPDATED_WEBSITE)
            .active(UPDATED_ACTIVE)
            .ratingAverage(UPDATED_RATING_AVERAGE)
            .category(UPDATED_CATEGORY)
            .keywords(UPDATED_KEYWORDS);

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

        partialUpdatedSociety
            .description(UPDATED_DESCRIPTION)
            .email(UPDATED_EMAIL)
            .searchInfo(UPDATED_SEARCH_INFO)
            .website(UPDATED_WEBSITE)
            .active(UPDATED_ACTIVE)
            .ratingAverage(UPDATED_RATING_AVERAGE);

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
            .title(UPDATED_TITLE)
            .tagline(UPDATED_TAGLINE)
            .description(UPDATED_DESCRIPTION)
            .email(UPDATED_EMAIL)
            .logo(UPDATED_LOGO)
            .logoContentType(UPDATED_LOGO_CONTENT_TYPE)
            .societyPicture(UPDATED_SOCIETY_PICTURE)
            .societyPictureContentType(UPDATED_SOCIETY_PICTURE_CONTENT_TYPE)
            .searchInfo(UPDATED_SEARCH_INFO)
            .website(UPDATED_WEBSITE)
            .active(UPDATED_ACTIVE)
            .ratingAverage(UPDATED_RATING_AVERAGE)
            .category(UPDATED_CATEGORY)
            .keywords(UPDATED_KEYWORDS);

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
