package bham.team.domain;

import static bham.team.domain.EventTestSamples.*;
import static bham.team.domain.TagTestSamples.*;
import static bham.team.domain.UserPreferencesTestSamples.*;
import static org.assertj.core.api.Assertions.assertThat;

import bham.team.web.rest.TestUtil;
import java.util.HashSet;
import java.util.Set;
import org.junit.jupiter.api.Test;

class UserPreferencesTest {

    @Test
    void equalsVerifier() throws Exception {
        TestUtil.equalsVerifier(UserPreferences.class);
        UserPreferences userPreferences1 = getUserPreferencesSample1();
        UserPreferences userPreferences2 = new UserPreferences();
        assertThat(userPreferences1).isNotEqualTo(userPreferences2);

        userPreferences2.setId(userPreferences1.getId());
        assertThat(userPreferences1).isEqualTo(userPreferences2);

        userPreferences2 = getUserPreferencesSample2();
        assertThat(userPreferences1).isNotEqualTo(userPreferences2);
    }

    @Test
    void tagsTest() {
        UserPreferences userPreferences = getUserPreferencesRandomSampleGenerator();
        Tag tagBack = getTagRandomSampleGenerator();

        userPreferences.addTags(tagBack);
        assertThat(userPreferences.getTags()).containsOnly(tagBack);

        userPreferences.removeTags(tagBack);
        assertThat(userPreferences.getTags()).doesNotContain(tagBack);

        userPreferences.tags(new HashSet<>(Set.of(tagBack)));
        assertThat(userPreferences.getTags()).containsOnly(tagBack);

        userPreferences.setTags(new HashSet<>());
        assertThat(userPreferences.getTags()).doesNotContain(tagBack);
    }

    @Test
    void eventsTest() {
        UserPreferences userPreferences = getUserPreferencesRandomSampleGenerator();
        Event eventBack = getEventRandomSampleGenerator();

        userPreferences.addEvents(eventBack);
        assertThat(userPreferences.getEvents()).containsOnly(eventBack);

        userPreferences.removeEvents(eventBack);
        assertThat(userPreferences.getEvents()).doesNotContain(eventBack);

        userPreferences.events(new HashSet<>(Set.of(eventBack)));
        assertThat(userPreferences.getEvents()).containsOnly(eventBack);

        userPreferences.setEvents(new HashSet<>());
        assertThat(userPreferences.getEvents()).doesNotContain(eventBack);
    }
}
