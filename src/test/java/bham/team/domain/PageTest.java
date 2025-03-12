package bham.team.domain;

import static bham.team.domain.PageTestSamples.*;
import static bham.team.domain.SocietyTestSamples.*;
import static org.assertj.core.api.Assertions.assertThat;

import bham.team.web.rest.TestUtil;
import org.junit.jupiter.api.Test;

class PageTest {

    @Test
    void equalsVerifier() throws Exception {
        TestUtil.equalsVerifier(Page.class);
        Page page1 = getPageSample1();
        Page page2 = new Page();
        assertThat(page1).isNotEqualTo(page2);

        page2.setId(page1.getId());
        assertThat(page1).isEqualTo(page2);

        page2 = getPageSample2();
        assertThat(page1).isNotEqualTo(page2);
    }

    @Test
    void societyTest() {
        Page page = getPageRandomSampleGenerator();
        Society societyBack = getSocietyRandomSampleGenerator();

        page.setSociety(societyBack);
        assertThat(page.getSociety()).isEqualTo(societyBack);

        page.society(null);
        assertThat(page.getSociety()).isNull();
    }
}
