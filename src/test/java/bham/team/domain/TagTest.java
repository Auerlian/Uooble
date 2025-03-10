package bham.team.domain;

import static bham.team.domain.EventTestSamples.*;
import static bham.team.domain.TagTestSamples.*;
import static bham.team.domain.UserPreferencesTestSamples.*;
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
    void userPreferencesTest() {
        Tag tag = getTagRandomSampleGenerator();
        UserPreferences userPreferencesBack = getUserPreferencesRandomSampleGenerator();

        tag.addUserPreferences(userPreferencesBack);
        assertThat(tag.getUserPreferences()).containsOnly(userPreferencesBack);
        assertThat(userPreferencesBack.getTags()).containsOnly(tag);

        tag.removeUserPreferences(userPreferencesBack);
        assertThat(tag.getUserPreferences()).doesNotContain(userPreferencesBack);
        assertThat(userPreferencesBack.getTags()).doesNotContain(tag);

        tag.userPreferences(new HashSet<>(Set.of(userPreferencesBack)));
        assertThat(tag.getUserPreferences()).containsOnly(userPreferencesBack);
        assertThat(userPreferencesBack.getTags()).containsOnly(tag);

        tag.setUserPreferences(new HashSet<>());
        assertThat(tag.getUserPreferences()).doesNotContain(userPreferencesBack);
        assertThat(userPreferencesBack.getTags()).doesNotContain(tag);
    }

    @Test
    void eventsTest() {
        Tag tag = getTagRandomSampleGenerator();
        Event eventBack = getEventRandomSampleGenerator();

        tag.addEvents(eventBack);
        assertThat(tag.getEvents()).containsOnly(eventBack);
        assertThat(eventBack.getTags()).containsOnly(tag);

        tag.removeEvents(eventBack);
        assertThat(tag.getEvents()).doesNotContain(eventBack);
        assertThat(eventBack.getTags()).doesNotContain(tag);

        tag.events(new HashSet<>(Set.of(eventBack)));
        assertThat(tag.getEvents()).containsOnly(eventBack);
        assertThat(eventBack.getTags()).containsOnly(tag);

        tag.setEvents(new HashSet<>());
        assertThat(tag.getEvents()).doesNotContain(eventBack);
        assertThat(eventBack.getTags()).doesNotContain(tag);
    }
}
