package bham.team.web.rest;

import static bham.team.domain.TeamProUserAsserts.*;
import static bham.team.web.rest.TestUtil.createUpdateProxyForBean;
import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.hasItem;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import bham.team.IntegrationTest;
import bham.team.domain.TeamProUser;
import bham.team.domain.enumeration.UserAuthorityType;
import bham.team.repository.TeamProUserRepository;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.persistence.EntityManager;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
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
 * Integration tests for the {@link TeamProUserResource} REST controller.
 */
@IntegrationTest
@ExtendWith(MockitoExtension.class)
@AutoConfigureMockMvc
@WithMockUser
class TeamProUserResourceIT {

    private static final String DEFAULT_USER_ID = "AAAAAAAAAA";
    private static final String UPDATED_USER_ID = "BBBBBBBBBB";

    private static final String DEFAULT_USERNAME = "AAAAAAAAAA";
    private static final String UPDATED_USERNAME = "BBBBBBBBBB";

    private static final String DEFAULT_EMAIL = "AAAAAAAAAA";
    private static final String UPDATED_EMAIL = "BBBBBBBBBB";

    private static final String DEFAULT_PASSWORD = "AAAAAAAAAA";
    private static final String UPDATED_PASSWORD = "BBBBBBBBBB";

    private static final byte[] DEFAULT_AVATAR = TestUtil.createByteArray(1, "0");
    private static final byte[] UPDATED_AVATAR = TestUtil.createByteArray(1, "1");
    private static final String DEFAULT_AVATAR_CONTENT_TYPE = "image/jpg";
    private static final String UPDATED_AVATAR_CONTENT_TYPE = "image/png";

    private static final Instant DEFAULT_CREATIONTIME = Instant.ofEpochMilli(0L);
    private static final Instant UPDATED_CREATIONTIME = Instant.now().truncatedTo(ChronoUnit.MILLIS);

    private static final Boolean DEFAULT_ACTIVATED = false;
    private static final Boolean UPDATED_ACTIVATED = true;

    private static final UserAuthorityType DEFAULT_AUTHORITY = UserAuthorityType.NORMAL;
    private static final UserAuthorityType UPDATED_AUTHORITY = UserAuthorityType.ADMIN;

    private static final String ENTITY_API_URL = "/api/team-pro-users";
    private static final String ENTITY_API_URL_ID = ENTITY_API_URL + "/{id}";

    private static Random random = new Random();
    private static AtomicLong longCount = new AtomicLong(random.nextInt() + (2 * Integer.MAX_VALUE));

    @Autowired
    private ObjectMapper om;

    @Autowired
    private TeamProUserRepository teamProUserRepository;

    @Mock
    private TeamProUserRepository teamProUserRepositoryMock;

    @Autowired
    private EntityManager em;

    @Autowired
    private MockMvc restTeamProUserMockMvc;

    private TeamProUser teamProUser;

    private TeamProUser insertedTeamProUser;

    /**
     * Create an entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static TeamProUser createEntity() {
        return new TeamProUser()
            .userID(DEFAULT_USER_ID)
            .username(DEFAULT_USERNAME)
            .email(DEFAULT_EMAIL)
            .password(DEFAULT_PASSWORD)
            .avatar(DEFAULT_AVATAR)
            .avatarContentType(DEFAULT_AVATAR_CONTENT_TYPE)
            .creationtime(DEFAULT_CREATIONTIME)
            .activated(DEFAULT_ACTIVATED)
            .authority(DEFAULT_AUTHORITY);
    }

    /**
     * Create an updated entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static TeamProUser createUpdatedEntity() {
        return new TeamProUser()
            .userID(UPDATED_USER_ID)
            .username(UPDATED_USERNAME)
            .email(UPDATED_EMAIL)
            .password(UPDATED_PASSWORD)
            .avatar(UPDATED_AVATAR)
            .avatarContentType(UPDATED_AVATAR_CONTENT_TYPE)
            .creationtime(UPDATED_CREATIONTIME)
            .activated(UPDATED_ACTIVATED)
            .authority(UPDATED_AUTHORITY);
    }

    @BeforeEach
    public void initTest() {
        teamProUser = createEntity();
    }

    @AfterEach
    public void cleanup() {
        if (insertedTeamProUser != null) {
            teamProUserRepository.delete(insertedTeamProUser);
            insertedTeamProUser = null;
        }
    }

    @Test
    @Transactional
    void createTeamProUser() throws Exception {
        long databaseSizeBeforeCreate = getRepositoryCount();
        // Create the TeamProUser
        var returnedTeamProUser = om.readValue(
            restTeamProUserMockMvc
                .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(teamProUser)))
                .andExpect(status().isCreated())
                .andReturn()
                .getResponse()
                .getContentAsString(),
            TeamProUser.class
        );

        // Validate the TeamProUser in the database
        assertIncrementedRepositoryCount(databaseSizeBeforeCreate);
        assertTeamProUserUpdatableFieldsEquals(returnedTeamProUser, getPersistedTeamProUser(returnedTeamProUser));

        insertedTeamProUser = returnedTeamProUser;
    }

    @Test
    @Transactional
    void createTeamProUserWithExistingId() throws Exception {
        // Create the TeamProUser with an existing ID
        teamProUser.setId(1L);

        long databaseSizeBeforeCreate = getRepositoryCount();

        // An entity with an existing ID cannot be created, so this API call must fail
        restTeamProUserMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(teamProUser)))
            .andExpect(status().isBadRequest());

        // Validate the TeamProUser in the database
        assertSameRepositoryCount(databaseSizeBeforeCreate);
    }

    @Test
    @Transactional
    void checkUserIDIsRequired() throws Exception {
        long databaseSizeBeforeTest = getRepositoryCount();
        // set the field null
        teamProUser.setUserID(null);

        // Create the TeamProUser, which fails.

        restTeamProUserMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(teamProUser)))
            .andExpect(status().isBadRequest());

        assertSameRepositoryCount(databaseSizeBeforeTest);
    }

    @Test
    @Transactional
    void checkUsernameIsRequired() throws Exception {
        long databaseSizeBeforeTest = getRepositoryCount();
        // set the field null
        teamProUser.setUsername(null);

        // Create the TeamProUser, which fails.

        restTeamProUserMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(teamProUser)))
            .andExpect(status().isBadRequest());

        assertSameRepositoryCount(databaseSizeBeforeTest);
    }

    @Test
    @Transactional
    void checkEmailIsRequired() throws Exception {
        long databaseSizeBeforeTest = getRepositoryCount();
        // set the field null
        teamProUser.setEmail(null);

        // Create the TeamProUser, which fails.

        restTeamProUserMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(teamProUser)))
            .andExpect(status().isBadRequest());

        assertSameRepositoryCount(databaseSizeBeforeTest);
    }

    @Test
    @Transactional
    void checkPasswordIsRequired() throws Exception {
        long databaseSizeBeforeTest = getRepositoryCount();
        // set the field null
        teamProUser.setPassword(null);

        // Create the TeamProUser, which fails.

        restTeamProUserMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(teamProUser)))
            .andExpect(status().isBadRequest());

        assertSameRepositoryCount(databaseSizeBeforeTest);
    }

    @Test
    @Transactional
    void checkActivatedIsRequired() throws Exception {
        long databaseSizeBeforeTest = getRepositoryCount();
        // set the field null
        teamProUser.setActivated(null);

        // Create the TeamProUser, which fails.

        restTeamProUserMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(teamProUser)))
            .andExpect(status().isBadRequest());

        assertSameRepositoryCount(databaseSizeBeforeTest);
    }

    @Test
    @Transactional
    void checkAuthorityIsRequired() throws Exception {
        long databaseSizeBeforeTest = getRepositoryCount();
        // set the field null
        teamProUser.setAuthority(null);

        // Create the TeamProUser, which fails.

        restTeamProUserMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(teamProUser)))
            .andExpect(status().isBadRequest());

        assertSameRepositoryCount(databaseSizeBeforeTest);
    }

    @Test
    @Transactional
    void getAllTeamProUsers() throws Exception {
        // Initialize the database
        insertedTeamProUser = teamProUserRepository.saveAndFlush(teamProUser);

        // Get all the teamProUserList
        restTeamProUserMockMvc
            .perform(get(ENTITY_API_URL + "?sort=id,desc"))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.[*].id").value(hasItem(teamProUser.getId().intValue())))
            .andExpect(jsonPath("$.[*].userID").value(hasItem(DEFAULT_USER_ID)))
            .andExpect(jsonPath("$.[*].username").value(hasItem(DEFAULT_USERNAME)))
            .andExpect(jsonPath("$.[*].email").value(hasItem(DEFAULT_EMAIL)))
            .andExpect(jsonPath("$.[*].password").value(hasItem(DEFAULT_PASSWORD)))
            .andExpect(jsonPath("$.[*].avatarContentType").value(hasItem(DEFAULT_AVATAR_CONTENT_TYPE)))
            .andExpect(jsonPath("$.[*].avatar").value(hasItem(Base64.getEncoder().encodeToString(DEFAULT_AVATAR))))
            .andExpect(jsonPath("$.[*].creationtime").value(hasItem(DEFAULT_CREATIONTIME.toString())))
            .andExpect(jsonPath("$.[*].activated").value(hasItem(DEFAULT_ACTIVATED.booleanValue())))
            .andExpect(jsonPath("$.[*].authority").value(hasItem(DEFAULT_AUTHORITY.toString())));
    }

    @SuppressWarnings({ "unchecked" })
    void getAllTeamProUsersWithEagerRelationshipsIsEnabled() throws Exception {
        when(teamProUserRepositoryMock.findAllWithEagerRelationships(any())).thenReturn(new PageImpl(new ArrayList<>()));

        restTeamProUserMockMvc.perform(get(ENTITY_API_URL + "?eagerload=true")).andExpect(status().isOk());

        verify(teamProUserRepositoryMock, times(1)).findAllWithEagerRelationships(any());
    }

    @SuppressWarnings({ "unchecked" })
    void getAllTeamProUsersWithEagerRelationshipsIsNotEnabled() throws Exception {
        when(teamProUserRepositoryMock.findAllWithEagerRelationships(any())).thenReturn(new PageImpl(new ArrayList<>()));

        restTeamProUserMockMvc.perform(get(ENTITY_API_URL + "?eagerload=false")).andExpect(status().isOk());
        verify(teamProUserRepositoryMock, times(1)).findAll(any(Pageable.class));
    }

    @Test
    @Transactional
    void getTeamProUser() throws Exception {
        // Initialize the database
        insertedTeamProUser = teamProUserRepository.saveAndFlush(teamProUser);

        // Get the teamProUser
        restTeamProUserMockMvc
            .perform(get(ENTITY_API_URL_ID, teamProUser.getId()))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.id").value(teamProUser.getId().intValue()))
            .andExpect(jsonPath("$.userID").value(DEFAULT_USER_ID))
            .andExpect(jsonPath("$.username").value(DEFAULT_USERNAME))
            .andExpect(jsonPath("$.email").value(DEFAULT_EMAIL))
            .andExpect(jsonPath("$.password").value(DEFAULT_PASSWORD))
            .andExpect(jsonPath("$.avatarContentType").value(DEFAULT_AVATAR_CONTENT_TYPE))
            .andExpect(jsonPath("$.avatar").value(Base64.getEncoder().encodeToString(DEFAULT_AVATAR)))
            .andExpect(jsonPath("$.creationtime").value(DEFAULT_CREATIONTIME.toString()))
            .andExpect(jsonPath("$.activated").value(DEFAULT_ACTIVATED.booleanValue()))
            .andExpect(jsonPath("$.authority").value(DEFAULT_AUTHORITY.toString()));
    }

    @Test
    @Transactional
    void getNonExistingTeamProUser() throws Exception {
        // Get the teamProUser
        restTeamProUserMockMvc.perform(get(ENTITY_API_URL_ID, Long.MAX_VALUE)).andExpect(status().isNotFound());
    }

    @Test
    @Transactional
    void putExistingTeamProUser() throws Exception {
        // Initialize the database
        insertedTeamProUser = teamProUserRepository.saveAndFlush(teamProUser);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the teamProUser
        TeamProUser updatedTeamProUser = teamProUserRepository.findById(teamProUser.getId()).orElseThrow();
        // Disconnect from session so that the updates on updatedTeamProUser are not directly saved in db
        em.detach(updatedTeamProUser);
        updatedTeamProUser
            .userID(UPDATED_USER_ID)
            .username(UPDATED_USERNAME)
            .email(UPDATED_EMAIL)
            .password(UPDATED_PASSWORD)
            .avatar(UPDATED_AVATAR)
            .avatarContentType(UPDATED_AVATAR_CONTENT_TYPE)
            .creationtime(UPDATED_CREATIONTIME)
            .activated(UPDATED_ACTIVATED)
            .authority(UPDATED_AUTHORITY);

        restTeamProUserMockMvc
            .perform(
                put(ENTITY_API_URL_ID, updatedTeamProUser.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(updatedTeamProUser))
            )
            .andExpect(status().isOk());

        // Validate the TeamProUser in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertPersistedTeamProUserToMatchAllProperties(updatedTeamProUser);
    }

    @Test
    @Transactional
    void putNonExistingTeamProUser() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        teamProUser.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restTeamProUserMockMvc
            .perform(
                put(ENTITY_API_URL_ID, teamProUser.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(teamProUser))
            )
            .andExpect(status().isBadRequest());

        // Validate the TeamProUser in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithIdMismatchTeamProUser() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        teamProUser.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restTeamProUserMockMvc
            .perform(
                put(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(teamProUser))
            )
            .andExpect(status().isBadRequest());

        // Validate the TeamProUser in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithMissingIdPathParamTeamProUser() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        teamProUser.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restTeamProUserMockMvc
            .perform(put(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(teamProUser)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the TeamProUser in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void partialUpdateTeamProUserWithPatch() throws Exception {
        // Initialize the database
        insertedTeamProUser = teamProUserRepository.saveAndFlush(teamProUser);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the teamProUser using partial update
        TeamProUser partialUpdatedTeamProUser = new TeamProUser();
        partialUpdatedTeamProUser.setId(teamProUser.getId());

        partialUpdatedTeamProUser
            .userID(UPDATED_USER_ID)
            .username(UPDATED_USERNAME)
            .avatar(UPDATED_AVATAR)
            .avatarContentType(UPDATED_AVATAR_CONTENT_TYPE)
            .creationtime(UPDATED_CREATIONTIME)
            .activated(UPDATED_ACTIVATED);

        restTeamProUserMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedTeamProUser.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedTeamProUser))
            )
            .andExpect(status().isOk());

        // Validate the TeamProUser in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertTeamProUserUpdatableFieldsEquals(
            createUpdateProxyForBean(partialUpdatedTeamProUser, teamProUser),
            getPersistedTeamProUser(teamProUser)
        );
    }

    @Test
    @Transactional
    void fullUpdateTeamProUserWithPatch() throws Exception {
        // Initialize the database
        insertedTeamProUser = teamProUserRepository.saveAndFlush(teamProUser);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the teamProUser using partial update
        TeamProUser partialUpdatedTeamProUser = new TeamProUser();
        partialUpdatedTeamProUser.setId(teamProUser.getId());

        partialUpdatedTeamProUser
            .userID(UPDATED_USER_ID)
            .username(UPDATED_USERNAME)
            .email(UPDATED_EMAIL)
            .password(UPDATED_PASSWORD)
            .avatar(UPDATED_AVATAR)
            .avatarContentType(UPDATED_AVATAR_CONTENT_TYPE)
            .creationtime(UPDATED_CREATIONTIME)
            .activated(UPDATED_ACTIVATED)
            .authority(UPDATED_AUTHORITY);

        restTeamProUserMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedTeamProUser.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedTeamProUser))
            )
            .andExpect(status().isOk());

        // Validate the TeamProUser in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertTeamProUserUpdatableFieldsEquals(partialUpdatedTeamProUser, getPersistedTeamProUser(partialUpdatedTeamProUser));
    }

    @Test
    @Transactional
    void patchNonExistingTeamProUser() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        teamProUser.setId(longCount.incrementAndGet());

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restTeamProUserMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, teamProUser.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(teamProUser))
            )
            .andExpect(status().isBadRequest());

        // Validate the TeamProUser in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithIdMismatchTeamProUser() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        teamProUser.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restTeamProUserMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(teamProUser))
            )
            .andExpect(status().isBadRequest());

        // Validate the TeamProUser in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithMissingIdPathParamTeamProUser() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        teamProUser.setId(longCount.incrementAndGet());

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restTeamProUserMockMvc
            .perform(patch(ENTITY_API_URL).contentType("application/merge-patch+json").content(om.writeValueAsBytes(teamProUser)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the TeamProUser in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void deleteTeamProUser() throws Exception {
        // Initialize the database
        insertedTeamProUser = teamProUserRepository.saveAndFlush(teamProUser);

        long databaseSizeBeforeDelete = getRepositoryCount();

        // Delete the teamProUser
        restTeamProUserMockMvc
            .perform(delete(ENTITY_API_URL_ID, teamProUser.getId()).accept(MediaType.APPLICATION_JSON))
            .andExpect(status().isNoContent());

        // Validate the database contains one less item
        assertDecrementedRepositoryCount(databaseSizeBeforeDelete);
    }

    protected long getRepositoryCount() {
        return teamProUserRepository.count();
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

    protected TeamProUser getPersistedTeamProUser(TeamProUser teamProUser) {
        return teamProUserRepository.findById(teamProUser.getId()).orElseThrow();
    }

    protected void assertPersistedTeamProUserToMatchAllProperties(TeamProUser expectedTeamProUser) {
        assertTeamProUserAllPropertiesEquals(expectedTeamProUser, getPersistedTeamProUser(expectedTeamProUser));
    }

    protected void assertPersistedTeamProUserToMatchUpdatableProperties(TeamProUser expectedTeamProUser) {
        assertTeamProUserAllUpdatablePropertiesEquals(expectedTeamProUser, getPersistedTeamProUser(expectedTeamProUser));
    }
}
