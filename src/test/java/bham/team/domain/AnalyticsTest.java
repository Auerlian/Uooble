package bham.team.domain;

import static bham.team.domain.AnalyticsTestSamples.*;
import static org.assertj.core.api.Assertions.assertThat;

import bham.team.web.rest.TestUtil;
import org.junit.jupiter.api.Test;

class AnalyticsTest {

    @Test
    void equalsVerifier() throws Exception {
        TestUtil.equalsVerifier(Analytics.class);
        Analytics analytics1 = getAnalyticsSample1();
        Analytics analytics2 = new Analytics();
        assertThat(analytics1).isNotEqualTo(analytics2);

        analytics2.setId(analytics1.getId());
        assertThat(analytics1).isEqualTo(analytics2);

        analytics2 = getAnalyticsSample2();
        assertThat(analytics1).isNotEqualTo(analytics2);
    }

    @Test
    void hashCodeVerifier() {
        Analytics analytics = new Analytics();
        assertThat(analytics.hashCode()).isZero();

        Analytics analytics1 = getAnalyticsSample1();
        analytics.setId(analytics1.getId());
        assertThat(analytics).hasSameHashCodeAs(analytics1);
    }
}
