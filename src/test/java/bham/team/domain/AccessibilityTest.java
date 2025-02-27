package bham.team.domain;

import static bham.team.domain.AccessibilityTestSamples.*;
import static bham.team.domain.TeamProUserTestSamples.*;
import static org.assertj.core.api.Assertions.assertThat;

import bham.team.web.rest.TestUtil;
import java.util.HashSet;
import java.util.Set;
import org.junit.jupiter.api.Test;

class AccessibilityTest {

    @Test
    void equalsVerifier() throws Exception {
        TestUtil.equalsVerifier(Accessibility.class);
        Accessibility accessibility1 = getAccessibilitySample1();
        Accessibility accessibility2 = new Accessibility();
        assertThat(accessibility1).isNotEqualTo(accessibility2);

        accessibility2.setId(accessibility1.getId());
        assertThat(accessibility1).isEqualTo(accessibility2);

        accessibility2 = getAccessibilitySample2();
        assertThat(accessibility1).isNotEqualTo(accessibility2);
    }

    @Test
    void userTest() {
        Accessibility accessibility = getAccessibilityRandomSampleGenerator();
        TeamProUser teamProUserBack = getTeamProUserRandomSampleGenerator();

        accessibility.addUser(teamProUserBack);
        assertThat(accessibility.getUsers()).containsOnly(teamProUserBack);
        assertThat(teamProUserBack.getAccessibility()).isEqualTo(accessibility);

        accessibility.removeUser(teamProUserBack);
        assertThat(accessibility.getUsers()).doesNotContain(teamProUserBack);
        assertThat(teamProUserBack.getAccessibility()).isNull();

        accessibility.users(new HashSet<>(Set.of(teamProUserBack)));
        assertThat(accessibility.getUsers()).containsOnly(teamProUserBack);
        assertThat(teamProUserBack.getAccessibility()).isEqualTo(accessibility);

        accessibility.setUsers(new HashSet<>());
        assertThat(accessibility.getUsers()).doesNotContain(teamProUserBack);
        assertThat(teamProUserBack.getAccessibility()).isNull();
    }
}
