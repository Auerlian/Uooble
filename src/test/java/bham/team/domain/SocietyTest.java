package bham.team.domain;

import static bham.team.domain.EventTestSamples.*;
import static bham.team.domain.PageTestSamples.*;
import static bham.team.domain.SocialMediaProfileTestSamples.*;
import static bham.team.domain.SocietyFeedbackTestSamples.*;
import static bham.team.domain.SocietyMembershipTestSamples.*;
import static bham.team.domain.SocietyTestSamples.*;
import static bham.team.domain.TagTestSamples.*;
import static bham.team.domain.TeamProUserTestSamples.*;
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
    void socialMediaProfilesTest() {
        Society society = getSocietyRandomSampleGenerator();
        SocialMediaProfile socialMediaProfileBack = getSocialMediaProfileRandomSampleGenerator();

        society.addSocialMediaProfiles(socialMediaProfileBack);
        assertThat(society.getSocialMediaProfiles()).containsOnly(socialMediaProfileBack);
        assertThat(socialMediaProfileBack.getSociety()).isEqualTo(society);

        society.removeSocialMediaProfiles(socialMediaProfileBack);
        assertThat(society.getSocialMediaProfiles()).doesNotContain(socialMediaProfileBack);
        assertThat(socialMediaProfileBack.getSociety()).isNull();

        society.socialMediaProfiles(new HashSet<>(Set.of(socialMediaProfileBack)));
        assertThat(society.getSocialMediaProfiles()).containsOnly(socialMediaProfileBack);
        assertThat(socialMediaProfileBack.getSociety()).isEqualTo(society);

        society.setSocialMediaProfiles(new HashSet<>());
        assertThat(society.getSocialMediaProfiles()).doesNotContain(socialMediaProfileBack);
        assertThat(socialMediaProfileBack.getSociety()).isNull();
    }

    @Test
    void feedbacksTest() {
        Society society = getSocietyRandomSampleGenerator();
        SocietyFeedback societyFeedbackBack = getSocietyFeedbackRandomSampleGenerator();

        society.addFeedbacks(societyFeedbackBack);
        assertThat(society.getFeedbacks()).containsOnly(societyFeedbackBack);
        assertThat(societyFeedbackBack.getSociety()).isEqualTo(society);

        society.removeFeedbacks(societyFeedbackBack);
        assertThat(society.getFeedbacks()).doesNotContain(societyFeedbackBack);
        assertThat(societyFeedbackBack.getSociety()).isNull();

        society.feedbacks(new HashSet<>(Set.of(societyFeedbackBack)));
        assertThat(society.getFeedbacks()).containsOnly(societyFeedbackBack);
        assertThat(societyFeedbackBack.getSociety()).isEqualTo(society);

        society.setFeedbacks(new HashSet<>());
        assertThat(society.getFeedbacks()).doesNotContain(societyFeedbackBack);
        assertThat(societyFeedbackBack.getSociety()).isNull();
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

    @Test
    void pagesTest() {
        Society society = getSocietyRandomSampleGenerator();
        Page pageBack = getPageRandomSampleGenerator();

        society.addPages(pageBack);
        assertThat(society.getPages()).containsOnly(pageBack);
        assertThat(pageBack.getSociety()).isEqualTo(society);

        society.removePages(pageBack);
        assertThat(society.getPages()).doesNotContain(pageBack);
        assertThat(pageBack.getSociety()).isNull();

        society.pages(new HashSet<>(Set.of(pageBack)));
        assertThat(society.getPages()).containsOnly(pageBack);
        assertThat(pageBack.getSociety()).isEqualTo(society);

        society.setPages(new HashSet<>());
        assertThat(society.getPages()).doesNotContain(pageBack);
        assertThat(pageBack.getSociety()).isNull();
    }

    @Test
    void membershipsTest() {
        Society society = getSocietyRandomSampleGenerator();
        SocietyMembership societyMembershipBack = getSocietyMembershipRandomSampleGenerator();

        society.addMemberships(societyMembershipBack);
        assertThat(society.getMemberships()).containsOnly(societyMembershipBack);
        assertThat(societyMembershipBack.getSociety()).isEqualTo(society);

        society.removeMemberships(societyMembershipBack);
        assertThat(society.getMemberships()).doesNotContain(societyMembershipBack);
        assertThat(societyMembershipBack.getSociety()).isNull();

        society.memberships(new HashSet<>(Set.of(societyMembershipBack)));
        assertThat(society.getMemberships()).containsOnly(societyMembershipBack);
        assertThat(societyMembershipBack.getSociety()).isEqualTo(society);

        society.setMemberships(new HashSet<>());
        assertThat(society.getMemberships()).doesNotContain(societyMembershipBack);
        assertThat(societyMembershipBack.getSociety()).isNull();
    }

    @Test
    void tagsTest() {
        Society society = getSocietyRandomSampleGenerator();
        Tag tagBack = getTagRandomSampleGenerator();

        society.addTags(tagBack);
        assertThat(society.getTags()).containsOnly(tagBack);

        society.removeTags(tagBack);
        assertThat(society.getTags()).doesNotContain(tagBack);

        society.tags(new HashSet<>(Set.of(tagBack)));
        assertThat(society.getTags()).containsOnly(tagBack);

        society.setTags(new HashSet<>());
        assertThat(society.getTags()).doesNotContain(tagBack);
    }

    @Test
    void favoritebyuserTest() {
        Society society = getSocietyRandomSampleGenerator();
        TeamProUser teamProUserBack = getTeamProUserRandomSampleGenerator();

        society.addFavoritebyuser(teamProUserBack);
        assertThat(society.getFavoritebyusers()).containsOnly(teamProUserBack);
        assertThat(teamProUserBack.getFavorites()).containsOnly(society);

        society.removeFavoritebyuser(teamProUserBack);
        assertThat(society.getFavoritebyusers()).doesNotContain(teamProUserBack);
        assertThat(teamProUserBack.getFavorites()).doesNotContain(society);

        society.favoritebyusers(new HashSet<>(Set.of(teamProUserBack)));
        assertThat(society.getFavoritebyusers()).containsOnly(teamProUserBack);
        assertThat(teamProUserBack.getFavorites()).containsOnly(society);

        society.setFavoritebyusers(new HashSet<>());
        assertThat(society.getFavoritebyusers()).doesNotContain(teamProUserBack);
        assertThat(teamProUserBack.getFavorites()).doesNotContain(society);
    }
}
