package bham.team.web.rest;

import static bham.team.domain.AccessibilityAsserts.*;
import static bham.team.web.rest.TestUtil.createUpdateProxyForBean;
import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.hasItem;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import bham.team.IntegrationTest;
import bham.team.domain.Accessibility;
import bham.team.domain.enumeration.FontSize;
import bham.team.domain.enumeration.LandingPage;
import bham.team.domain.enumeration.Language;
import bham.team.repository.AccessibilityRepository;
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
 * Integration tests for the {@link AccessibilityResource} REST controller.
 */
@IntegrationTest
@AutoConfigureMockMvc
@WithMockUser
class AccessibilityResourceIT {

    private static final Boolean DEFAULT_DARK_MODE = false;
    private static final Boolean UPDATED_DARK_MODE = true;

    private static final Boolean DEFAULT_HIGH_CONTRAST = false;
    private static final Boolean UPDATED_HIGH_CONTRAST = true;

    private static final Boolean DEFAULT_REDUCED_MOTION = false;
    private static final Boolean UPDATED_REDUCED_MOTION = true;

    private static final LandingPage DEFAULT_LANDING_PAGE = LandingPage.HOME;
    private static final LandingPage UPDATED_LANDING_PAGE = LandingPage.SOCIETIES;

    private static final Language DEFAULT_LANGUAGE = Language.ENGLISH;
    private static final Language UPDATED_LANGUAGE = Language.SPANISH;

    private static final FontSize DEFAULT_FONT_SIZE = FontSize.SMALL;
    private static final FontSize UPDATED_FONT_SIZE = FontSize.DEFAULT;

    private static final String ENTITY_API_URL = "/api/accessibilities";
    private static final String ENTITY_API_URL_ID = ENTITY_API_URL + "/{id}";

    private static Random random = new Random();
    private static AtomicLong longCount = new AtomicLong(random.nextInt() + (2 * Integer.MAX_VALUE));

    @Autowired
    private ObjectMapper om;

    @Autowired
    private AccessibilityRepository accessibilityRepository;

    @Autowired
    private EntityManager em;

    @Autowired
    private MockMvc restAccessibilityMockMvc;

    private Accessibility accessibility;

    private Accessibility insertedAccessibility;

    /**
     * Create an entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static Accessibility createEntity() {
        return new Accessibility()
            .darkMode(DEFAULT_DARK_MODE)
            .highContrast(DEFAULT_HIGH_CONTRAST)
            .reducedMotion(DEFAULT_REDUCED_MOTION)
            .landingPage(DEFAULT_LANDING_PAGE)
            .language(DEFAULT_LANGUAGE)
            .fontSize(DEFAULT_FONT_SIZE);
    }

    /**
     * Create an updated entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static Accessibility createUpdatedEntity() {
        return new Accessibility()
            .darkMode(UPDATED_DARK_MODE)
            .highContrast(UPDATED_HIGH_CONTRAST)
            .reducedMotion(UPDATED_REDUCED_MOTION)
            .landingPage(UPDATED_LANDING_PAGE)
            .language(UPDATED_LANGUAGE)
            .fontSize(UPDATED_FONT_SIZE);
    }

    @BeforeEach
    public void initTest() {
        accessibility = createEntity();
    }

    @AfterEach
    public void cleanup() {
        if (insertedAccessibility != null) {
            accessibilityRepository.delete(insertedAccessibility);
            insertedAccessibility = null;
        }
    }

    @Test
    @Transactional
    void createAccessibility() throws Exception {
        long databaseSizeBeforeCreate = getRepositoryCount();
        // Create the Accessibility
        var returnedAccessibility = om.readValue(
            restAccessibilityMockMvc
                .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(accessibility)))
                .andExpect(status().isCreated())
                .andReturn()
                .getResponse()
                .getContentAsString(),
            Accessibility.class
        );

        // Validate the Accessibility in the database
        assertIncrementedRepositoryCount(databaseSizeBeforeCreate);
        assertAccessibilityUpdatableFieldsEquals(returnedAccessibility, getPersistedAccessibility(returnedAccessibility));

        insertedAccessibility = returnedAccessibility;
    }

    @Test
    @Transactional
    void createAccessibilityWithExistingId() throws Exception {
        // Create the Accessibility with an existing ID
        accessibility.setId(1L);

        long databaseSizeBeforeCreate = getRepositoryCount();

        // An entity with an existing ID cannot be created, so this API call must fail
        restAccessibilityMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(accessibility)))
            .andExpect(status().isBadRequest());

        // Validate the Accessibility in the database
        assertSameRepositoryCount(databaseSizeBeforeCreate);
    }

    @Test
    @Transactional
    void checkDarkModeIsRequired() throws Exception {
        long databaseSizeBeforeTest = getRepositoryCount();
        // set the field null
        accessibility.setDarkMode(null);

        // Create the Accessibility, which fails.

        restAccessibilityMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(accessibility)))
            .andExpect(status().isBadRequest());

        assertSameRepositoryCount(databaseSizeBeforeTest);
    }

    @Test
    @Transactional
    void checkHighContrastIsRequired() throws Exception {
        long databaseSizeBeforeTest = getRepositoryCount();
        // set the field null
        accessibility.setHighContrast(null);

        // Create the Accessibility, which fails.

        restAccessibilityMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(accessibility)))
            .andExpect(status().isBadRequest());

        assertSameRepositoryCount(databaseSizeBeforeTest);
    }

    @Test
    @Transactional
    void checkReducedMotionIsRequired() throws Exception {
        long databaseSizeBeforeTest = getRepositoryCount();
        // set the field null
        accessibility.setReducedMotion(null);

        // Create the Accessibility, which fails.

        restAccessibilityMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(accessibility)))
            .andExpect(status().isBadRequest());

        assertSameRepositoryCount(databaseSizeBeforeTest);
    }

    @Test
    @Transactional
    void checkLandingPageIsRequired() throws Exception {
        long databaseSizeBeforeTest = getRepositoryCount();
        // set the field null
        accessibility.setLandingPage(null);

        // Create the Accessibility, which fails.

        restAccessibilityMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(accessibility)))
            .andExpect(status().isBadRequest());

        assertSameRepositoryCount(databaseSizeBeforeTest);
    }

    @Test
    @Transactional
    void checkLanguageIsRequired() throws Exception {
        long databaseSizeBeforeTest = getRepositoryCount();
        // set the field null
        accessibility.setLanguage(null);

        // Create the Accessibility, which fails.

        restAccessibilityMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(accessibility)))
            .andExpect(status().isBadRequest());

        assertSameRepositoryCount(databaseSizeBeforeTest);
    }

    @Test
    @Transactional
    void checkFontSizeIsRequired() throws Exception {
        long databaseSizeBeforeTest = getRepositoryCount();
        // set the field null
        accessibility.setFontSize(null);

        // Create the Accessibility, which fails.

        restAccessibilityMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(accessibility)))
            .andExpect(status().isBadRequest());

        assertSameRepositoryCount(databaseSizeBeforeTest);
    }

    @Test
    @Transactional
    void getAllAccessibilities() throws Exception {
        // Initialize the database
        insertedAccessibility = accessibilityRepository.saveAndFlush(accessibility);

        // Get all the accessibilityList
        restAccessibilityMockMvc
            .perform(get(ENTITY_API_URL + "?sort=id,desc"))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.[*].id").value(hasItem(accessibility.getId().intValue())))
            .andExpect(jsonPath("$.[*].darkMode").value(hasItem(DEFAULT_DARK_MODE.booleanValue())))
            .andExpect(jsonPath("$.[*].highContrast").value(hasItem(DEFAULT_HIGH_CONTRAST.booleanValue())))
            .andExpect(jsonPath("$.[*].reducedMotion").value(hasItem(DEFAULT_REDUCED_MOTION.booleanValue())))
            .andExpect(jsonPath("$.[*].landingPage").value(hasItem(DEFAULT_LANDING_PAGE.toString())))
            .andExpect(jsonPath("$.[*].language").value(hasItem(DEFAULT_LANGUAGE.toString())))
            .andExpect(jsonPath("$.[*].fontSize").value(hasItem(DEFAULT_FONT_SIZE.toString())));
    }

    @Test
    @Transactional
    void getAccessibility() throws Exception {
        // Initialize the database
        insertedAccessibility = accessibilityRepository.saveAndFlush(accessibility);

        // Get the accessibility
        restAccessibilityMockMvc
            .perform(get(ENTITY_API_URL_ID, accessibility.getId()))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.id").value(accessibility.getId().intValue()))
            .andExpect(jsonPath("$.darkMode").value(DEFAULT_DARK_MODE.booleanValue()))
            .andExpect(jsonPath("$.highContrast").value(DEFAULT_HIGH_CONTRAST.booleanValue()))
            .andExpect(jsonPath("$.reducedMotion").value(DEFAULT_REDUCED_MOTION.booleanValue()))
            .andExpect(jsonPath("$.landingPage").value(DEFAULT_LANDING_PAGE.toString()))
            .andExpect(jsonPath("$.language").value(DEFAULT_LANGUAGE.toString()))
            .andExpect(jsonPath("$.fontSize").value(DEFAULT_FONT_SIZE.toString()));
    }

    @Test
    @Transactional
    void getNonExistingAccessibility() throws Exception {
        // Get the accessibility
        restAccessibilityMockMvc.perform(get(ENTITY_API_URL_ID, Long.MAX_VALUE)).andExpect(status().isNotFound());
    }

    @Test
    @Transactional
    void putExistingAccessibility() throws Exception {
        // Initialize the database
        insertedAccessibility = accessibilityRepository.saveAndFlush(accessibility);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the accessibility
        Accessibility updatedAccessibility = accessibilityRepository.findById(accessibility.getId()).orElseThrow();
        // Disconnect from session so that the updates on updatedAccessibility are not directly saved in db
        em.detach(updatedAccessibility);
        updatedAccessibility
            .darkMode(UPDATED_DARK_MODE)
            .highContrast(UPDATED_HIGH_CONTRAST)
            .reducedMotion(UPDATED_REDUCED_MOTION)
            .landingPage(UPDATED_LANDING_PAGE)
            .language(UPDATED_LANGUAGE)
            .fontSize(UPDATED_FONT_SIZE);

        restAccessibilityMockMvc
            .perform(
                put(ENTITY_API_URL_ID, updatedAccessibility.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(updatedAccessibility))
            )
            .andExpect(status().isOk());

        // Validate the Accessibility in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertPersistedAccessibilityToMatchAllProperties(updatedAccessibility);
    }

    @Test
    @Transactional
    void putNonExistingAccessibility() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        accessibility.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restAccessibilityMockMvc
            .perform(
                put(ENTITY_API_URL_ID, accessibility.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(accessibility))
            )
            .andExpect(status().isBadRequest());

        // Validate the Accessibility in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithIdMismatchAccessibility() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        accessibility.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restAccessibilityMockMvc
            .perform(
                put(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(accessibility))
            )
            .andExpect(status().isBadRequest());

        // Validate the Accessibility in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithMissingIdPathParamAccessibility() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        accessibility.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restAccessibilityMockMvc
            .perform(put(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(accessibility)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the Accessibility in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void partialUpdateAccessibilityWithPatch() throws Exception {
        // Initialize the database
        insertedAccessibility = accessibilityRepository.saveAndFlush(accessibility);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the accessibility using partial update
        Accessibility partialUpdatedAccessibility = new Accessibility();
        partialUpdatedAccessibility.setId(accessibility.getId());

        partialUpdatedAccessibility
            .darkMode(UPDATED_DARK_MODE)
            .highContrast(UPDATED_HIGH_CONTRAST)
            .reducedMotion(UPDATED_REDUCED_MOTION)
            .language(UPDATED_LANGUAGE)
            .fontSize(UPDATED_FONT_SIZE);

        restAccessibilityMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedAccessibility.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedAccessibility))
            )
            .andExpect(status().isOk());

        // Validate the Accessibility in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertAccessibilityUpdatableFieldsEquals(
            createUpdateProxyForBean(partialUpdatedAccessibility, accessibility),
            getPersistedAccessibility(accessibility)
        );
    }

    @Test
    @Transactional
    void fullUpdateAccessibilityWithPatch() throws Exception {
        // Initialize the database
        insertedAccessibility = accessibilityRepository.saveAndFlush(accessibility);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the accessibility using partial update
        Accessibility partialUpdatedAccessibility = new Accessibility();
        partialUpdatedAccessibility.setId(accessibility.getId());

        partialUpdatedAccessibility
            .darkMode(UPDATED_DARK_MODE)
            .highContrast(UPDATED_HIGH_CONTRAST)
            .reducedMotion(UPDATED_REDUCED_MOTION)
            .landingPage(UPDATED_LANDING_PAGE)
            .language(UPDATED_LANGUAGE)
            .fontSize(UPDATED_FONT_SIZE);

        restAccessibilityMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedAccessibility.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedAccessibility))
            )
            .andExpect(status().isOk());

        // Validate the Accessibility in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertAccessibilityUpdatableFieldsEquals(partialUpdatedAccessibility, getPersistedAccessibility(partialUpdatedAccessibility));
    }

    @Test
    @Transactional
    void patchNonExistingAccessibility() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        accessibility.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restAccessibilityMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, accessibility.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(accessibility))
            )
            .andExpect(status().isBadRequest());

        // Validate the Accessibility in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithIdMismatchAccessibility() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        accessibility.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restAccessibilityMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(accessibility))
            )
            .andExpect(status().isBadRequest());

        // Validate the Accessibility in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithMissingIdPathParamAccessibility() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        accessibility.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restAccessibilityMockMvc
            .perform(patch(ENTITY_API_URL).contentType("application/merge-patch+json").content(om.writeValueAsBytes(accessibility)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the Accessibility in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void deleteAccessibility() throws Exception {
        // Initialize the database
        insertedAccessibility = accessibilityRepository.saveAndFlush(accessibility);

        long databaseSizeBeforeDelete = getRepositoryCount();

        // Delete the accessibility
        restAccessibilityMockMvc
            .perform(delete(ENTITY_API_URL_ID, accessibility.getId()).accept(MediaType.APPLICATION_JSON))
            .andExpect(status().isNoContent());

        // Validate the database contains one less item
        assertDecrementedRepositoryCount(databaseSizeBeforeDelete);
    }

    protected long getRepositoryCount() {
        return accessibilityRepository.count();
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

    protected Accessibility getPersistedAccessibility(Accessibility accessibility) {
        return accessibilityRepository.findById(accessibility.getId()).orElseThrow();
    }

    protected void assertPersistedAccessibilityToMatchAllProperties(Accessibility expectedAccessibility) {
        assertAccessibilityAllPropertiesEquals(expectedAccessibility, getPersistedAccessibility(expectedAccessibility));
    }

    protected void assertPersistedAccessibilityToMatchUpdatableProperties(Accessibility expectedAccessibility) {
        assertAccessibilityAllUpdatablePropertiesEquals(expectedAccessibility, getPersistedAccessibility(expectedAccessibility));
    }
}
