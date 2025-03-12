package bham.team.web.rest;

import static bham.team.domain.TeamAdminAsserts.*;
import static bham.team.web.rest.TestUtil.createUpdateProxyForBean;
import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.hasItem;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import bham.team.IntegrationTest;
import bham.team.domain.TeamAdmin;
import bham.team.domain.enumeration.UserRole;
import bham.team.repository.TeamAdminRepository;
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
 * Integration tests for the {@link TeamAdminResource} REST controller.
 */
@IntegrationTest
@AutoConfigureMockMvc
@WithMockUser
class TeamAdminResourceIT {

    private static final Long DEFAULT_ADMIN_ID = 1L;
    private static final Long UPDATED_ADMIN_ID = 2L;

    private static final String DEFAULT_ADMIN_NAME = "AAAAAAAAAA";
    private static final String UPDATED_ADMIN_NAME = "BBBBBBBBBB";

    private static final UserRole DEFAULT_ROLE = UserRole.STUDENT;
    private static final UserRole UPDATED_ROLE = UserRole.ADMIN;

    private static final String DEFAULT_EMAIL = "AAAAAAAAAA";
    private static final String UPDATED_EMAIL = "BBBBBBBBBB";

    private static final Instant DEFAULT_CREATED_AT = Instant.ofEpochMilli(0L);
    private static final Instant UPDATED_CREATED_AT = Instant.now().truncatedTo(ChronoUnit.MILLIS);

    private static final String ENTITY_API_URL = "/api/team-admins";
    private static final String ENTITY_API_URL_ID = ENTITY_API_URL + "/{id}";

    private static Random random = new Random();
    private static AtomicLong longCount = new AtomicLong(random.nextInt() + (2 * Integer.MAX_VALUE));

    @Autowired
    private ObjectMapper om;

    @Autowired
    private TeamAdminRepository teamAdminRepository;

    @Autowired
    private EntityManager em;

    @Autowired
    private MockMvc restTeamAdminMockMvc;

    private TeamAdmin teamAdmin;

    private TeamAdmin insertedTeamAdmin;

    /**
     * Create an entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static TeamAdmin createEntity() {
        return new TeamAdmin()
            .adminID(DEFAULT_ADMIN_ID)
            .adminName(DEFAULT_ADMIN_NAME)
            .role(DEFAULT_ROLE)
            .email(DEFAULT_EMAIL)
            .createdAt(DEFAULT_CREATED_AT);
    }

    /**
     * Create an updated entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static TeamAdmin createUpdatedEntity() {
        return new TeamAdmin()
            .adminID(UPDATED_ADMIN_ID)
            .adminName(UPDATED_ADMIN_NAME)
            .role(UPDATED_ROLE)
            .email(UPDATED_EMAIL)
            .createdAt(UPDATED_CREATED_AT);
    }

    @BeforeEach
    public void initTest() {
        teamAdmin = createEntity();
    }

    @AfterEach
    public void cleanup() {
        if (insertedTeamAdmin != null) {
            teamAdminRepository.delete(insertedTeamAdmin);
            insertedTeamAdmin = null;
        }
    }

    @Test
    @Transactional
    void createTeamAdmin() throws Exception {
        long databaseSizeBeforeCreate = getRepositoryCount();
        // Create the TeamAdmin
        var returnedTeamAdmin = om.readValue(
            restTeamAdminMockMvc
                .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(teamAdmin)))
                .andExpect(status().isCreated())
                .andReturn()
                .getResponse()
                .getContentAsString(),
            TeamAdmin.class
        );

        // Validate the TeamAdmin in the database
        assertIncrementedRepositoryCount(databaseSizeBeforeCreate);
        assertTeamAdminUpdatableFieldsEquals(returnedTeamAdmin, getPersistedTeamAdmin(returnedTeamAdmin));

        insertedTeamAdmin = returnedTeamAdmin;
    }

    @Test
    @Transactional
    void createTeamAdminWithExistingId() throws Exception {
        // Create the TeamAdmin with an existing ID
        teamAdmin.setId(1L);

        long databaseSizeBeforeCreate = getRepositoryCount();

        // An entity with an existing ID cannot be created, so this API call must fail
        restTeamAdminMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(teamAdmin)))
            .andExpect(status().isBadRequest());

        // Validate the TeamAdmin in the database
        assertSameRepositoryCount(databaseSizeBeforeCreate);
    }

    @Test
    @Transactional
    void checkAdminIDIsRequired() throws Exception {
        long databaseSizeBeforeTest = getRepositoryCount();
        // set the field null
        teamAdmin.setAdminID(null);

        // Create the TeamAdmin, which fails.

        restTeamAdminMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(teamAdmin)))
            .andExpect(status().isBadRequest());

        assertSameRepositoryCount(databaseSizeBeforeTest);
    }

    @Test
    @Transactional
    void checkAdminNameIsRequired() throws Exception {
        long databaseSizeBeforeTest = getRepositoryCount();
        // set the field null
        teamAdmin.setAdminName(null);

        // Create the TeamAdmin, which fails.

        restTeamAdminMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(teamAdmin)))
            .andExpect(status().isBadRequest());

        assertSameRepositoryCount(databaseSizeBeforeTest);
    }

    @Test
    @Transactional
    void checkRoleIsRequired() throws Exception {
        long databaseSizeBeforeTest = getRepositoryCount();
        // set the field null
        teamAdmin.setRole(null);

        // Create the TeamAdmin, which fails.

        restTeamAdminMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(teamAdmin)))
            .andExpect(status().isBadRequest());

        assertSameRepositoryCount(databaseSizeBeforeTest);
    }

    @Test
    @Transactional
    void checkEmailIsRequired() throws Exception {
        long databaseSizeBeforeTest = getRepositoryCount();
        // set the field null
        teamAdmin.setEmail(null);

        // Create the TeamAdmin, which fails.

        restTeamAdminMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(teamAdmin)))
            .andExpect(status().isBadRequest());

        assertSameRepositoryCount(databaseSizeBeforeTest);
    }

    @Test
    @Transactional
    void checkCreatedAtIsRequired() throws Exception {
        long databaseSizeBeforeTest = getRepositoryCount();
        // set the field null
        teamAdmin.setCreatedAt(null);

        // Create the TeamAdmin, which fails.

        restTeamAdminMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(teamAdmin)))
            .andExpect(status().isBadRequest());

        assertSameRepositoryCount(databaseSizeBeforeTest);
    }

    @Test
    @Transactional
    void getAllTeamAdmins() throws Exception {
        // Initialize the database
        insertedTeamAdmin = teamAdminRepository.saveAndFlush(teamAdmin);

        // Get all the teamAdminList
        restTeamAdminMockMvc
            .perform(get(ENTITY_API_URL + "?sort=id,desc"))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.[*].id").value(hasItem(teamAdmin.getId().intValue())))
            .andExpect(jsonPath("$.[*].adminID").value(hasItem(DEFAULT_ADMIN_ID.intValue())))
            .andExpect(jsonPath("$.[*].adminName").value(hasItem(DEFAULT_ADMIN_NAME)))
            .andExpect(jsonPath("$.[*].role").value(hasItem(DEFAULT_ROLE.toString())))
            .andExpect(jsonPath("$.[*].email").value(hasItem(DEFAULT_EMAIL)))
            .andExpect(jsonPath("$.[*].createdAt").value(hasItem(DEFAULT_CREATED_AT.toString())));
    }

    @Test
    @Transactional
    void getTeamAdmin() throws Exception {
        // Initialize the database
        insertedTeamAdmin = teamAdminRepository.saveAndFlush(teamAdmin);

        // Get the teamAdmin
        restTeamAdminMockMvc
            .perform(get(ENTITY_API_URL_ID, teamAdmin.getId()))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.id").value(teamAdmin.getId().intValue()))
            .andExpect(jsonPath("$.adminID").value(DEFAULT_ADMIN_ID.intValue()))
            .andExpect(jsonPath("$.adminName").value(DEFAULT_ADMIN_NAME))
            .andExpect(jsonPath("$.role").value(DEFAULT_ROLE.toString()))
            .andExpect(jsonPath("$.email").value(DEFAULT_EMAIL))
            .andExpect(jsonPath("$.createdAt").value(DEFAULT_CREATED_AT.toString()));
    }

    @Test
    @Transactional
    void getNonExistingTeamAdmin() throws Exception {
        // Get the teamAdmin
        restTeamAdminMockMvc.perform(get(ENTITY_API_URL_ID, Long.MAX_VALUE)).andExpect(status().isNotFound());
    }

    @Test
    @Transactional
    void putExistingTeamAdmin() throws Exception {
        // Initialize the database
        insertedTeamAdmin = teamAdminRepository.saveAndFlush(teamAdmin);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the teamAdmin
        TeamAdmin updatedTeamAdmin = teamAdminRepository.findById(teamAdmin.getId()).orElseThrow();
        // Disconnect from session so that the updates on updatedTeamAdmin are not directly saved in db
        em.detach(updatedTeamAdmin);
        updatedTeamAdmin
            .adminID(UPDATED_ADMIN_ID)
            .adminName(UPDATED_ADMIN_NAME)
            .role(UPDATED_ROLE)
            .email(UPDATED_EMAIL)
            .createdAt(UPDATED_CREATED_AT);

        restTeamAdminMockMvc
            .perform(
                put(ENTITY_API_URL_ID, updatedTeamAdmin.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(updatedTeamAdmin))
            )
            .andExpect(status().isOk());

        // Validate the TeamAdmin in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertPersistedTeamAdminToMatchAllProperties(updatedTeamAdmin);
    }

    @Test
    @Transactional
    void putNonExistingTeamAdmin() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        teamAdmin.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restTeamAdminMockMvc
            .perform(
                put(ENTITY_API_URL_ID, teamAdmin.getId()).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(teamAdmin))
            )
            .andExpect(status().isBadRequest());

        // Validate the TeamAdmin in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithIdMismatchTeamAdmin() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        teamAdmin.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restTeamAdminMockMvc
            .perform(
                put(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(teamAdmin))
            )
            .andExpect(status().isBadRequest());

        // Validate the TeamAdmin in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithMissingIdPathParamTeamAdmin() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        teamAdmin.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restTeamAdminMockMvc
            .perform(put(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(teamAdmin)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the TeamAdmin in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void partialUpdateTeamAdminWithPatch() throws Exception {
        // Initialize the database
        insertedTeamAdmin = teamAdminRepository.saveAndFlush(teamAdmin);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the teamAdmin using partial update
        TeamAdmin partialUpdatedTeamAdmin = new TeamAdmin();
        partialUpdatedTeamAdmin.setId(teamAdmin.getId());

        partialUpdatedTeamAdmin.adminName(UPDATED_ADMIN_NAME).role(UPDATED_ROLE).email(UPDATED_EMAIL).createdAt(UPDATED_CREATED_AT);

        restTeamAdminMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedTeamAdmin.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedTeamAdmin))
            )
            .andExpect(status().isOk());

        // Validate the TeamAdmin in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertTeamAdminUpdatableFieldsEquals(
            createUpdateProxyForBean(partialUpdatedTeamAdmin, teamAdmin),
            getPersistedTeamAdmin(teamAdmin)
        );
    }

    @Test
    @Transactional
    void fullUpdateTeamAdminWithPatch() throws Exception {
        // Initialize the database
        insertedTeamAdmin = teamAdminRepository.saveAndFlush(teamAdmin);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the teamAdmin using partial update
        TeamAdmin partialUpdatedTeamAdmin = new TeamAdmin();
        partialUpdatedTeamAdmin.setId(teamAdmin.getId());

        partialUpdatedTeamAdmin
            .adminID(UPDATED_ADMIN_ID)
            .adminName(UPDATED_ADMIN_NAME)
            .role(UPDATED_ROLE)
            .email(UPDATED_EMAIL)
            .createdAt(UPDATED_CREATED_AT);

        restTeamAdminMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedTeamAdmin.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedTeamAdmin))
            )
            .andExpect(status().isOk());

        // Validate the TeamAdmin in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertTeamAdminUpdatableFieldsEquals(partialUpdatedTeamAdmin, getPersistedTeamAdmin(partialUpdatedTeamAdmin));
    }

    @Test
    @Transactional
    void patchNonExistingTeamAdmin() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        teamAdmin.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restTeamAdminMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, teamAdmin.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(teamAdmin))
            )
            .andExpect(status().isBadRequest());

        // Validate the TeamAdmin in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithIdMismatchTeamAdmin() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        teamAdmin.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restTeamAdminMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(teamAdmin))
            )
            .andExpect(status().isBadRequest());

        // Validate the TeamAdmin in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithMissingIdPathParamTeamAdmin() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        teamAdmin.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restTeamAdminMockMvc
            .perform(patch(ENTITY_API_URL).contentType("application/merge-patch+json").content(om.writeValueAsBytes(teamAdmin)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the TeamAdmin in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void deleteTeamAdmin() throws Exception {
        // Initialize the database
        insertedTeamAdmin = teamAdminRepository.saveAndFlush(teamAdmin);

        long databaseSizeBeforeDelete = getRepositoryCount();

        // Delete the teamAdmin
        restTeamAdminMockMvc
            .perform(delete(ENTITY_API_URL_ID, teamAdmin.getId()).accept(MediaType.APPLICATION_JSON))
            .andExpect(status().isNoContent());

        // Validate the database contains one less item
        assertDecrementedRepositoryCount(databaseSizeBeforeDelete);
    }

    protected long getRepositoryCount() {
        return teamAdminRepository.count();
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

    protected TeamAdmin getPersistedTeamAdmin(TeamAdmin teamAdmin) {
        return teamAdminRepository.findById(teamAdmin.getId()).orElseThrow();
    }

    protected void assertPersistedTeamAdminToMatchAllProperties(TeamAdmin expectedTeamAdmin) {
        assertTeamAdminAllPropertiesEquals(expectedTeamAdmin, getPersistedTeamAdmin(expectedTeamAdmin));
    }

    protected void assertPersistedTeamAdminToMatchUpdatableProperties(TeamAdmin expectedTeamAdmin) {
        assertTeamAdminAllUpdatablePropertiesEquals(expectedTeamAdmin, getPersistedTeamAdmin(expectedTeamAdmin));
    }
}
