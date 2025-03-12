package bham.team.domain;

import static bham.team.domain.TeamAdminTestSamples.*;
import static bham.team.domain.TeamProUserTestSamples.*;
import static org.assertj.core.api.Assertions.assertThat;

import bham.team.web.rest.TestUtil;
import org.junit.jupiter.api.Test;

class TeamAdminTest {

    @Test
    void equalsVerifier() throws Exception {
        TestUtil.equalsVerifier(TeamAdmin.class);
        TeamAdmin teamAdmin1 = getTeamAdminSample1();
        TeamAdmin teamAdmin2 = new TeamAdmin();
        assertThat(teamAdmin1).isNotEqualTo(teamAdmin2);

        teamAdmin2.setId(teamAdmin1.getId());
        assertThat(teamAdmin1).isEqualTo(teamAdmin2);

        teamAdmin2 = getTeamAdminSample2();
        assertThat(teamAdmin1).isNotEqualTo(teamAdmin2);
    }

    @Test
    void teamProUserTest() {
        TeamAdmin teamAdmin = getTeamAdminRandomSampleGenerator();
        TeamProUser teamProUserBack = getTeamProUserRandomSampleGenerator();

        teamAdmin.setTeamProUser(teamProUserBack);
        assertThat(teamAdmin.getTeamProUser()).isEqualTo(teamProUserBack);

        teamAdmin.teamProUser(null);
        assertThat(teamAdmin.getTeamProUser()).isNull();
    }
}
