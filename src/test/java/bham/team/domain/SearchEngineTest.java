package bham.team.domain;

import static bham.team.domain.SearchEngineTestSamples.*;
import static bham.team.domain.TeamProUserTestSamples.*;
import static org.assertj.core.api.Assertions.assertThat;

import bham.team.web.rest.TestUtil;
import org.junit.jupiter.api.Test;

class SearchEngineTest {

    @Test
    void equalsVerifier() throws Exception {
        TestUtil.equalsVerifier(SearchEngine.class);
        SearchEngine searchEngine1 = getSearchEngineSample1();
        SearchEngine searchEngine2 = new SearchEngine();
        assertThat(searchEngine1).isNotEqualTo(searchEngine2);

        searchEngine2.setId(searchEngine1.getId());
        assertThat(searchEngine1).isEqualTo(searchEngine2);

        searchEngine2 = getSearchEngineSample2();
        assertThat(searchEngine1).isNotEqualTo(searchEngine2);
    }

    @Test
    void userTest() {
        SearchEngine searchEngine = getSearchEngineRandomSampleGenerator();
        TeamProUser teamProUserBack = getTeamProUserRandomSampleGenerator();

        searchEngine.setUser(teamProUserBack);
        assertThat(searchEngine.getUser()).isEqualTo(teamProUserBack);

        searchEngine.user(null);
        assertThat(searchEngine.getUser()).isNull();
    }
}
