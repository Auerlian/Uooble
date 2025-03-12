package bham.team.service.mapper;

import static bham.team.domain.AnalyticsAsserts.*;
import static bham.team.domain.AnalyticsTestSamples.*;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

class AnalyticsMapperTest {

    private AnalyticsMapper analyticsMapper;

    @BeforeEach
    void setUp() {
        analyticsMapper = new AnalyticsMapperImpl();
    }

    @Test
    void shouldConvertToDtoAndBack() {
        var expected = getAnalyticsSample1();
        var actual = analyticsMapper.toEntity(analyticsMapper.toDto(expected));
        assertAnalyticsAllPropertiesEquals(expected, actual);
    }
}
