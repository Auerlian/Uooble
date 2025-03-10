package bham.team.domain;

import static bham.team.domain.EventTestSamples.*;
import static bham.team.domain.SocietyTestSamples.*;
import static bham.team.domain.TagTestSamples.*;
import static bham.team.domain.UserPreferencesTestSamples.*;
import static org.assertj.core.api.Assertions.assertThat;

import bham.team.web.rest.TestUtil;
import java.util.HashSet;
import java.util.Set;
import org.junit.jupiter.api.Test;

class EventTest {

    @Test
    void equalsVerifier() throws Exception {
        TestUtil.equalsVerifier(Event.class);
        Event event1 = getEventSample1();
        Event event2 = new Event();
        assertThat(event1).isNotEqualTo(event2);

        event2.setId(event1.getId());
        assertThat(event1).isEqualTo(event2);

        event2 = getEventSample2();
        assertThat(event1).isNotEqualTo(event2);
    }

    @Test
    void tagsTest() {
        Event event = getEventRandomSampleGenerator();
        Tag tagBack = getTagRandomSampleGenerator();

        event.addTags(tagBack);
        assertThat(event.getTags()).containsOnly(tagBack);

        event.removeTags(tagBack);
        assertThat(event.getTags()).doesNotContain(tagBack);

        event.tags(new HashSet<>(Set.of(tagBack)));
        assertThat(event.getTags()).containsOnly(tagBack);

        event.setTags(new HashSet<>());
        assertThat(event.getTags()).doesNotContain(tagBack);
    }

    @Test
    void societyTest() {
        Event event = getEventRandomSampleGenerator();
        Society societyBack = getSocietyRandomSampleGenerator();

        event.setSociety(societyBack);
        assertThat(event.getSociety()).isEqualTo(societyBack);

        event.society(null);
        assertThat(event.getSociety()).isNull();
    }

    @Test
    void usersTest() {
        Event event = getEventRandomSampleGenerator();
        UserPreferences userPreferencesBack = getUserPreferencesRandomSampleGenerator();

        event.addUsers(userPreferencesBack);
        assertThat(event.getUsers()).containsOnly(userPreferencesBack);
        assertThat(userPreferencesBack.getEvents()).containsOnly(event);

        event.removeUsers(userPreferencesBack);
        assertThat(event.getUsers()).doesNotContain(userPreferencesBack);
        assertThat(userPreferencesBack.getEvents()).doesNotContain(event);

        event.users(new HashSet<>(Set.of(userPreferencesBack)));
        assertThat(event.getUsers()).containsOnly(userPreferencesBack);
        assertThat(userPreferencesBack.getEvents()).containsOnly(event);

        event.setUsers(new HashSet<>());
        assertThat(event.getUsers()).doesNotContain(userPreferencesBack);
        assertThat(userPreferencesBack.getEvents()).doesNotContain(event);
    }
}
