package bham.team.domain;

import static bham.team.domain.SocietyFeedbackTestSamples.*;
import static bham.team.domain.SocietyTestSamples.*;
import static org.assertj.core.api.Assertions.assertThat;

import bham.team.web.rest.TestUtil;
import org.junit.jupiter.api.Test;

class SocietyFeedbackTest {

    @Test
    void equalsVerifier() throws Exception {
        TestUtil.equalsVerifier(SocietyFeedback.class);
        SocietyFeedback societyFeedback1 = getSocietyFeedbackSample1();
        SocietyFeedback societyFeedback2 = new SocietyFeedback();
        assertThat(societyFeedback1).isNotEqualTo(societyFeedback2);

        societyFeedback2.setId(societyFeedback1.getId());
        assertThat(societyFeedback1).isEqualTo(societyFeedback2);

        societyFeedback2 = getSocietyFeedbackSample2();
        assertThat(societyFeedback1).isNotEqualTo(societyFeedback2);
    }

    @Test
    void societyTest() {
        SocietyFeedback societyFeedback = getSocietyFeedbackRandomSampleGenerator();
        Society societyBack = getSocietyRandomSampleGenerator();

        societyFeedback.setSociety(societyBack);
        assertThat(societyFeedback.getSociety()).isEqualTo(societyBack);

        societyFeedback.society(null);
        assertThat(societyFeedback.getSociety()).isNull();
    }
}
