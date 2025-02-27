package bham.team.domain;

import static bham.team.domain.PageTestSamples.*;
import static bham.team.domain.SessionTestSamples.*;
import static bham.team.domain.TeamProUserTestSamples.*;
import static org.assertj.core.api.Assertions.assertThat;

import bham.team.web.rest.TestUtil;
import org.junit.jupiter.api.Test;

class SessionTest {

    @Test
    void equalsVerifier() throws Exception {
        TestUtil.equalsVerifier(Session.class);
        Session session1 = getSessionSample1();
        Session session2 = new Session();
        assertThat(session1).isNotEqualTo(session2);

        session2.setId(session1.getId());
        assertThat(session1).isEqualTo(session2);

        session2 = getSessionSample2();
        assertThat(session1).isNotEqualTo(session2);
    }

    @Test
    void pageTest() {
        Session session = getSessionRandomSampleGenerator();
        Page pageBack = getPageRandomSampleGenerator();

        session.setPage(pageBack);
        assertThat(session.getPage()).isEqualTo(pageBack);

        session.page(null);
        assertThat(session.getPage()).isNull();
    }

    @Test
    void userTest() {
        Session session = getSessionRandomSampleGenerator();
        TeamProUser teamProUserBack = getTeamProUserRandomSampleGenerator();

        session.setUser(teamProUserBack);
        assertThat(session.getUser()).isEqualTo(teamProUserBack);

        session.user(null);
        assertThat(session.getUser()).isNull();
    }
}
