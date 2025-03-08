package bham.team.service.mapper;

import bham.team.domain.Analytics;
import bham.team.service.dto.AnalyticsDTO;
import org.mapstruct.*;

/**
 * Mapper for the entity {@link Analytics} and its DTO {@link AnalyticsDTO}.
 */
@Mapper(componentModel = "spring")
public interface AnalyticsMapper extends EntityMapper<AnalyticsDTO, Analytics> {}
