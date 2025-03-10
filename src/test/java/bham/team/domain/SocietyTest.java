package bham.team.domain;

import static bham.team.domain.EventTestSamples.*;
import static bham.team.domain.SocietyTestSamples.*;
import static org.assertj.core.api.Assertions.assertThat;

import bham.team.web.rest.TestUtil;
import java.util.HashSet;
import java.util.Set;
import org.junit.jupiter.api.Test;

class SocietyTest {

    @Test
    void equalsVerifier() throws Exception {
        TestUtil.equalsVerifier(Society.class);
        Society society1 = getSocietySample1();
        Society society2 = new Society();
        assertThat(society1).isNotEqualTo(society2);

        society2.setId(society1.getId());
        assertThat(society1).isEqualTo(society2);

        society2 = getSocietySample2();
        assertThat(society1).isNotEqualTo(society2);
    }

    @Test
    void eventsTest() {
        Society society = getSocietyRandomSampleGenerator();
        Event eventBack = getEventRandomSampleGenerator();

        society.addEvents(eventBack);
        assertThat(society.getEvents()).containsOnly(eventBack);
        assertThat(eventBack.getSociety()).isEqualTo(society);

        society.removeEvents(eventBack);
        assertThat(society.getEvents()).doesNotContain(eventBack);
        assertThat(eventBack.getSociety()).isNull();

        society.events(new HashSet<>(Set.of(eventBack)));
        assertThat(society.getEvents()).containsOnly(eventBack);
        assertThat(eventBack.getSociety()).isEqualTo(society);

        society.setEvents(new HashSet<>());
        assertThat(society.getEvents()).doesNotContain(eventBack);
        assertThat(eventBack.getSociety()).isNull();
    }
}
