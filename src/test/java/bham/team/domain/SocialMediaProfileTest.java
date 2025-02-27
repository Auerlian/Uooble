package bham.team.domain;

import static bham.team.domain.SocialMediaProfileTestSamples.*;
import static bham.team.domain.SocietyTestSamples.*;
import static org.assertj.core.api.Assertions.assertThat;

import bham.team.web.rest.TestUtil;
import org.junit.jupiter.api.Test;

class SocialMediaProfileTest {

    @Test
    void equalsVerifier() throws Exception {
        TestUtil.equalsVerifier(SocialMediaProfile.class);
        SocialMediaProfile socialMediaProfile1 = getSocialMediaProfileSample1();
        SocialMediaProfile socialMediaProfile2 = new SocialMediaProfile();
        assertThat(socialMediaProfile1).isNotEqualTo(socialMediaProfile2);

        socialMediaProfile2.setId(socialMediaProfile1.getId());
        assertThat(socialMediaProfile1).isEqualTo(socialMediaProfile2);

        socialMediaProfile2 = getSocialMediaProfileSample2();
        assertThat(socialMediaProfile1).isNotEqualTo(socialMediaProfile2);
    }

    @Test
    void societyTest() {
        SocialMediaProfile socialMediaProfile = getSocialMediaProfileRandomSampleGenerator();
        Society societyBack = getSocietyRandomSampleGenerator();

        socialMediaProfile.setSociety(societyBack);
        assertThat(socialMediaProfile.getSociety()).isEqualTo(societyBack);

        socialMediaProfile.society(null);
        assertThat(socialMediaProfile.getSociety()).isNull();
    }
}
