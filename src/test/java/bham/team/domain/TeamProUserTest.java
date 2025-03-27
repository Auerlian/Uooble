package bham.team.domain;

import static bham.team.domain.AccessibilityTestSamples.*;
import static bham.team.domain.AdminTestSamples.*;
import static bham.team.domain.SearchEngineTestSamples.*;
import static bham.team.domain.SessionTestSamples.*;
import static bham.team.domain.SocietyMembershipTestSamples.*;
import static bham.team.domain.SocietyTestSamples.*;
import static bham.team.domain.TeamAdminTestSamples.*;
import static bham.team.domain.TeamProUserTestSamples.*;
import static bham.team.domain.UserPreferencesTestSamples.*;
import static org.assertj.core.api.Assertions.assertThat;

import bham.team.web.rest.TestUtil;
import java.util.HashSet;
import java.util.Set;
import org.junit.jupiter.api.Test;

class TeamProUserTest {

    @Test
    void equalsVerifier() throws Exception {
        TestUtil.equalsVerifier(TeamProUser.class);
        TeamProUser teamProUser1 = getTeamProUserSample1();
        TeamProUser teamProUser2 = new TeamProUser();
        assertThat(teamProUser1).isNotEqualTo(teamProUser2);

        teamProUser2.setId(teamProUser1.getId());
        assertThat(teamProUser1).isEqualTo(teamProUser2);

        teamProUser2 = getTeamProUserSample2();
        assertThat(teamProUser1).isNotEqualTo(teamProUser2);
    }

    @Test
    void accessibilityTest() {
        TeamProUser teamProUser = getTeamProUserRandomSampleGenerator();
        Accessibility accessibilityBack = getAccessibilityRandomSampleGenerator();

        teamProUser.setAccessibility(accessibilityBack);
        assertThat(teamProUser.getAccessibility()).isEqualTo(accessibilityBack);

        teamProUser.accessibility(null);
        assertThat(teamProUser.getAccessibility()).isNull();
    }

    @Test
    void preferencesTest() {
        TeamProUser teamProUser = getTeamProUserRandomSampleGenerator();
        UserPreferences userPreferencesBack = getUserPreferencesRandomSampleGenerator();

        teamProUser.setPreferences(userPreferencesBack);
        assertThat(teamProUser.getPreferences()).isEqualTo(userPreferencesBack);

        teamProUser.preferences(null);
        assertThat(teamProUser.getPreferences()).isNull();
    }

    @Test
    void sessionsTest() {
        TeamProUser teamProUser = getTeamProUserRandomSampleGenerator();
        Session sessionBack = getSessionRandomSampleGenerator();

        teamProUser.addSessions(sessionBack);
        assertThat(teamProUser.getSessions()).containsOnly(sessionBack);
        assertThat(sessionBack.getUser()).isEqualTo(teamProUser);

        teamProUser.removeSessions(sessionBack);
        assertThat(teamProUser.getSessions()).doesNotContain(sessionBack);
        assertThat(sessionBack.getUser()).isNull();

        teamProUser.sessions(new HashSet<>(Set.of(sessionBack)));
        assertThat(teamProUser.getSessions()).containsOnly(sessionBack);
        assertThat(sessionBack.getUser()).isEqualTo(teamProUser);

        teamProUser.setSessions(new HashSet<>());
        assertThat(teamProUser.getSessions()).doesNotContain(sessionBack);
        assertThat(sessionBack.getUser()).isNull();
    }

    @Test
    void searchesTest() {
        TeamProUser teamProUser = getTeamProUserRandomSampleGenerator();
        SearchEngine searchEngineBack = getSearchEngineRandomSampleGenerator();

        teamProUser.addSearches(searchEngineBack);
        assertThat(teamProUser.getSearches()).containsOnly(searchEngineBack);
        assertThat(searchEngineBack.getUser()).isEqualTo(teamProUser);

        teamProUser.removeSearches(searchEngineBack);
        assertThat(teamProUser.getSearches()).doesNotContain(searchEngineBack);
        assertThat(searchEngineBack.getUser()).isNull();

        teamProUser.searches(new HashSet<>(Set.of(searchEngineBack)));
        assertThat(teamProUser.getSearches()).containsOnly(searchEngineBack);
        assertThat(searchEngineBack.getUser()).isEqualTo(teamProUser);

        teamProUser.setSearches(new HashSet<>());
        assertThat(teamProUser.getSearches()).doesNotContain(searchEngineBack);
        assertThat(searchEngineBack.getUser()).isNull();
    }

    @Test
    void membershipsTest() {
        TeamProUser teamProUser = getTeamProUserRandomSampleGenerator();
        SocietyMembership societyMembershipBack = getSocietyMembershipRandomSampleGenerator();

        teamProUser.addMemberships(societyMembershipBack);
        assertThat(teamProUser.getMemberships()).containsOnly(societyMembershipBack);
        assertThat(societyMembershipBack.getUser()).isEqualTo(teamProUser);

        teamProUser.removeMemberships(societyMembershipBack);
        assertThat(teamProUser.getMemberships()).doesNotContain(societyMembershipBack);
        assertThat(societyMembershipBack.getUser()).isNull();

        teamProUser.memberships(new HashSet<>(Set.of(societyMembershipBack)));
        assertThat(teamProUser.getMemberships()).containsOnly(societyMembershipBack);
        assertThat(societyMembershipBack.getUser()).isEqualTo(teamProUser);

        teamProUser.setMemberships(new HashSet<>());
        assertThat(teamProUser.getMemberships()).doesNotContain(societyMembershipBack);
        assertThat(societyMembershipBack.getUser()).isNull();
    }

    @Test
    void favoriteTest() {
        TeamProUser teamProUser = getTeamProUserRandomSampleGenerator();
        Society societyBack = getSocietyRandomSampleGenerator();

        teamProUser.addFavorite(societyBack);
        assertThat(teamProUser.getFavorites()).containsOnly(societyBack);

        teamProUser.removeFavorite(societyBack);
        assertThat(teamProUser.getFavorites()).doesNotContain(societyBack);

        teamProUser.favorites(new HashSet<>(Set.of(societyBack)));
        assertThat(teamProUser.getFavorites()).containsOnly(societyBack);

        teamProUser.setFavorites(new HashSet<>());
        assertThat(teamProUser.getFavorites()).doesNotContain(societyBack);
    }

    @Test
    void adminTest() {
        TeamProUser teamProUser = getTeamProUserRandomSampleGenerator();
        Admin adminBack = getAdminRandomSampleGenerator();

        teamProUser.setAdmin(adminBack);
        assertThat(teamProUser.getAdmin()).isEqualTo(adminBack);
        assertThat(adminBack.getTeamProUser()).isEqualTo(teamProUser);

        teamProUser.admin(null);
        assertThat(teamProUser.getAdmin()).isNull();
        assertThat(adminBack.getTeamProUser()).isNull();
    }

    @Test
    void teamAdminTest() {
        TeamProUser teamProUser = getTeamProUserRandomSampleGenerator();
        TeamAdmin teamAdminBack = getTeamAdminRandomSampleGenerator();

        teamProUser.setTeamAdmin(teamAdminBack);
        assertThat(teamProUser.getTeamAdmin()).isEqualTo(teamAdminBack);
        assertThat(teamAdminBack.getTeamProUser()).isEqualTo(teamProUser);

        teamProUser.teamAdmin(null);
        assertThat(teamProUser.getTeamAdmin()).isNull();
        assertThat(teamAdminBack.getTeamProUser()).isNull();
    }
}
