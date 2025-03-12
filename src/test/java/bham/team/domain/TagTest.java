package bham.team.domain;

import static bham.team.domain.SocietyTestSamples.*;
import static bham.team.domain.TagTestSamples.*;
import static org.assertj.core.api.Assertions.assertThat;

import bham.team.web.rest.TestUtil;
import java.util.HashSet;
import java.util.Set;
import org.junit.jupiter.api.Test;

class TagTest {

    @Test
    void equalsVerifier() throws Exception {
        TestUtil.equalsVerifier(Tag.class);
        Tag tag1 = getTagSample1();
        Tag tag2 = new Tag();
        assertThat(tag1).isNotEqualTo(tag2);

        tag2.setId(tag1.getId());
        assertThat(tag1).isEqualTo(tag2);

        tag2 = getTagSample2();
        assertThat(tag1).isNotEqualTo(tag2);
    }

    @Test
    void societiesTest() {
        Tag tag = getTagRandomSampleGenerator();
        Society societyBack = getSocietyRandomSampleGenerator();

        tag.addSocieties(societyBack);
        assertThat(tag.getSocieties()).containsOnly(societyBack);
        assertThat(societyBack.getTags()).containsOnly(tag);

        tag.removeSocieties(societyBack);
        assertThat(tag.getSocieties()).doesNotContain(societyBack);
        assertThat(societyBack.getTags()).doesNotContain(tag);

        tag.societies(new HashSet<>(Set.of(societyBack)));
        assertThat(tag.getSocieties()).containsOnly(societyBack);
        assertThat(societyBack.getTags()).containsOnly(tag);

        tag.setSocieties(new HashSet<>());
        assertThat(tag.getSocieties()).doesNotContain(societyBack);
        assertThat(societyBack.getTags()).doesNotContain(tag);
    }
}
