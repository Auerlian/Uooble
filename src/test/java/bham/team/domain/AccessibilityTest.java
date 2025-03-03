package bham.team.domain;

import static bham.team.domain.AccessibilityTestSamples.*;
import static bham.team.domain.TeamProUserTestSamples.*;
import static org.assertj.core.api.Assertions.assertThat;

import bham.team.web.rest.TestUtil;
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

        accessibility.setUser(teamProUserBack);
        assertThat(accessibility.getUser()).isEqualTo(teamProUserBack);
        assertThat(teamProUserBack.getAccessibility()).isEqualTo(accessibility);

        accessibility.user(null);
        assertThat(accessibility.getUser()).isNull();
        assertThat(teamProUserBack.getAccessibility()).isNull();
    }
}
