package bham.team.domain;

import static bham.team.domain.SocietyMembershipTestSamples.*;
import static bham.team.domain.SocietyTestSamples.*;
import static bham.team.domain.TeamProUserTestSamples.*;
import static org.assertj.core.api.Assertions.assertThat;

import bham.team.web.rest.TestUtil;
import org.junit.jupiter.api.Test;

class SocietyMembershipTest {

    @Test
    void equalsVerifier() throws Exception {
        TestUtil.equalsVerifier(SocietyMembership.class);
        SocietyMembership societyMembership1 = getSocietyMembershipSample1();
        SocietyMembership societyMembership2 = new SocietyMembership();
        assertThat(societyMembership1).isNotEqualTo(societyMembership2);

        societyMembership2.setId(societyMembership1.getId());
        assertThat(societyMembership1).isEqualTo(societyMembership2);

        societyMembership2 = getSocietyMembershipSample2();
        assertThat(societyMembership1).isNotEqualTo(societyMembership2);
    }

    @Test
    void societyTest() {
        SocietyMembership societyMembership = getSocietyMembershipRandomSampleGenerator();
        Society societyBack = getSocietyRandomSampleGenerator();

        societyMembership.setSociety(societyBack);
        assertThat(societyMembership.getSociety()).isEqualTo(societyBack);

        societyMembership.society(null);
        assertThat(societyMembership.getSociety()).isNull();
    }

    @Test
    void userTest() {
        SocietyMembership societyMembership = getSocietyMembershipRandomSampleGenerator();
        TeamProUser teamProUserBack = getTeamProUserRandomSampleGenerator();

        societyMembership.setUser(teamProUserBack);
        assertThat(societyMembership.getUser()).isEqualTo(teamProUserBack);

        societyMembership.user(null);
        assertThat(societyMembership.getUser()).isNull();
    }
}
