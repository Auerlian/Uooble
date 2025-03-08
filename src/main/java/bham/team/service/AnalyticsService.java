package bham.team.service;

import bham.team.domain.Analytics;
import bham.team.repository.AnalyticsRepository;
import bham.team.service.dto.AnalyticsDTO;
import bham.team.service.mapper.AnalyticsMapper;
import java.util.LinkedList;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Service Implementation for managing {@link bham.team.domain.Analytics}.
 */
@Service
@Transactional
public class AnalyticsService {

    private static final Logger LOG = LoggerFactory.getLogger(AnalyticsService.class);

    private final AnalyticsRepository analyticsRepository;

    private final AnalyticsMapper analyticsMapper;

    public AnalyticsService(AnalyticsRepository analyticsRepository, AnalyticsMapper analyticsMapper) {
        this.analyticsRepository = analyticsRepository;
        this.analyticsMapper = analyticsMapper;
    }

    /**
     * Save a analytics.
     *
     * @param analyticsDTO the entity to save.
     * @return the persisted entity.
     */
    public AnalyticsDTO save(AnalyticsDTO analyticsDTO) {
        LOG.debug("Request to save Analytics : {}", analyticsDTO);
        Analytics analytics = analyticsMapper.toEntity(analyticsDTO);
        analytics = analyticsRepository.save(analytics);
        return analyticsMapper.toDto(analytics);
    }

    /**
     * Get all the analytics.
     *
     * @return the list of entities.
     */
    @Transactional(readOnly = true)
    public List<AnalyticsDTO> findAll() {
        LOG.debug("Request to get all Analytics");
        return analyticsRepository.findAll().stream().map(analyticsMapper::toDto).collect(Collectors.toCollection(LinkedList::new));
    }

    /**
     * Get one analytics by id.
     *
     * @param id the id of the entity.
     * @return the entity.
     */
    @Transactional(readOnly = true)
    public Optional<AnalyticsDTO> findOne(Long id) {
        LOG.debug("Request to get Analytics : {}", id);
        return analyticsRepository.findById(id).map(analyticsMapper::toDto);
    }

    /**
     * Delete the analytics by id.
     *
     * @param id the id of the entity.
     */
    public void delete(Long id) {
        LOG.debug("Request to delete Analytics : {}", id);
        analyticsRepository.deleteById(id);
    }
}
