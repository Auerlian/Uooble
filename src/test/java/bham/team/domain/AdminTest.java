package bham.team.domain;

import static bham.team.domain.AdminTestSamples.*;
import static bham.team.domain.TeamProUserTestSamples.*;
import static org.assertj.core.api.Assertions.assertThat;

import bham.team.web.rest.TestUtil;
import org.junit.jupiter.api.Test;

class AdminTest {

    @Test
    void equalsVerifier() throws Exception {
        TestUtil.equalsVerifier(Admin.class);
        Admin admin1 = getAdminSample1();
        Admin admin2 = new Admin();
        assertThat(admin1).isNotEqualTo(admin2);

        admin2.setId(admin1.getId());
        assertThat(admin1).isEqualTo(admin2);

        admin2 = getAdminSample2();
        assertThat(admin1).isNotEqualTo(admin2);
    }

    @Test
    void teamProUserTest() {
        Admin admin = getAdminRandomSampleGenerator();
        TeamProUser teamProUserBack = getTeamProUserRandomSampleGenerator();

        admin.setTeamProUser(teamProUserBack);
        assertThat(admin.getTeamProUser()).isEqualTo(teamProUserBack);

        admin.teamProUser(null);
        assertThat(admin.getTeamProUser()).isNull();
    }
}
