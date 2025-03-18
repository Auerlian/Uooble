package bham.team.service;

import bham.team.domain.Analytics;
import bham.team.domain.Page;
import bham.team.domain.Session;
import bham.team.repository.AnalyticsRepository;
import bham.team.repository.PageRepository;
import bham.team.repository.SessionRepository;
import bham.team.service.dto.AnalyticsDTO;
import bham.team.service.dto.SocietyAnalyticsDTO;
import bham.team.service.dto.SocietyAnalyticsDTO.TimeBin;
import bham.team.service.dto.SocietyAnalyticsDTO.TimeSeriesPoint;
import bham.team.service.mapper.AnalyticsMapper;
import java.sql.Time;
import java.time.Instant;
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
    private final PageRepository pageRepository;
    private final SessionRepository sessionRepository;

    private final AnalyticsMapper analyticsMapper;

    public AnalyticsService(
        AnalyticsRepository analyticsRepository,
        AnalyticsMapper analyticsMapper,
        PageRepository pageRepository,
        SessionRepository sessionRepository
    ) {
        this.analyticsRepository = analyticsRepository;
        this.analyticsMapper = analyticsMapper;
        this.pageRepository = pageRepository;
        this.sessionRepository = sessionRepository;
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

    /**
     * Get all the analytics by society id.
     *
     * @param societyId the id of the society.
     * @return the list of entities.
     */
    @Transactional(readOnly = true)
    public SocietyAnalyticsDTO getSocietyAnalytics(Long societyId) {
        // 1. Find pages belonging to that society
        List<Page> societyPages = pageRepository.findBySocietyId(societyId);
        if (societyPages.isEmpty()) {
            return new SocietyAnalyticsDTO(List.of(), List.of(), List.of(), 0, List.of());
        }

        // 2. Get all sessions for those pages
        List<Session> sessions = sessionRepository.findAllByPageIn(societyPages);

        // 3. Process views by day/week/month
        List<TimeSeriesPoint> last7Days = calculateViewsOverLastDays(sessions, 7);
        List<TimeSeriesPoint> last4Weeks = calculateViewsOverLastWeeks(sessions, 4);
        List<TimeSeriesPoint> last12Months = calculateViewsOverLastMonths(sessions, 12);

        // 4. Average time
        double avgTime = calculateAverageSessionDuration(sessions);

        // 5. Time spent distribution (8 bins)
        List<TimeBin> distribution = calculateTimeBins(sessions, 8);

        return new SocietyAnalyticsDTO(last7Days, last4Weeks, last12Months, avgTime, distribution);
    }

    private List<TimeSeriesPoint> calculateViewsOverLastDays(List<Session> sessions, int days) {
        // get the start of today
        Instant today = Instant.now();
        today = today.truncatedTo(java.time.temporal.ChronoUnit.DAYS);

        TimeSeriesPoint[] points = new TimeSeriesPoint[days];

        // iterate through the sessions. If in the last `days` days, increment the count
        for (Session session : sessions) {
            Instant start = session.getStartTime();
            if (today.toEpochMilli() - start.toEpochMilli() < days * 24 * 60 * 60 * 1000) {
                int index = (int) ((today.toEpochMilli() - start.toEpochMilli()) / (24 * 60 * 60 * 1000));
                if (index >= 0 && index < days) {
                    if (points[index] == null) {
                        points[index] = new TimeSeriesPoint(start.toString(), 1);
                    } else {
                        points[index].setCount(points[index].getCount() + 1);
                    }
                }
            }
        }
        return List.of(points);
    }

    private List<TimeSeriesPoint> calculateViewsOverLastWeeks(List<Session> sessions, int weeks) {
        Instant today = Instant.now();
        today = today.truncatedTo(java.time.temporal.ChronoUnit.DAYS);

        TimeSeriesPoint[] points = new TimeSeriesPoint[weeks];

        for (Session session : sessions) {
            Instant start = session.getStartTime();
            if (today.toEpochMilli() - start.toEpochMilli() < weeks * 7 * 24 * 60 * 60 * 1000) {
                int index = (int) ((today.toEpochMilli() - start.toEpochMilli()) / (7 * 24 * 60 * 60 * 1000));
                if (index >= 0 && index < weeks) {
                    if (points[index] == null) {
                        points[index] = new TimeSeriesPoint(start.toString(), 1);
                    } else {
                        points[index].setCount(points[index].getCount() + 1);
                    }
                }
            }
        }
        return List.of(points);
    }

    private List<TimeSeriesPoint> calculateViewsOverLastMonths(List<Session> sessions, int months) {
        Instant today = Instant.now();
        today = today.truncatedTo(java.time.temporal.ChronoUnit.DAYS);

        TimeSeriesPoint[] points = new TimeSeriesPoint[months];

        for (Session session : sessions) {
            Instant start = session.getStartTime();
            if (today.toEpochMilli() - start.toEpochMilli() < months * 30 * 24 * 60 * 60 * 1000) {
                int index = (int) ((today.toEpochMilli() - start.toEpochMilli()) / (30 * 24 * 60 * 60 * 1000));
                if (index >= 0 && index < months) {
                    if (points[index] == null) {
                        points[index] = new TimeSeriesPoint(start.toString(), 1);
                    } else {
                        points[index].setCount(points[index].getCount() + 1);
                    }
                }
            }
        }
        return List.of(points);
    }

    private double calculateAverageSessionDuration(List<Session> sessions) {
        double totalDuration = 0;
        for (Session session : sessions) {
            totalDuration += session.getEndTime().toEpochMilli() - session.getStartTime().toEpochMilli();
        }
        return totalDuration / sessions.size();
    }

    private List<TimeBin> calculateTimeBins(List<Session> sessions, int numBins) {
        long minDuration = Long.MAX_VALUE;
        long maxDuration = Long.MIN_VALUE;

        for (Session session : sessions) {
            long duration = session.getEndTime().toEpochMilli() - session.getStartTime().toEpochMilli();
            minDuration = Math.min(minDuration, duration);
            maxDuration = Math.max(maxDuration, duration);
        }

        long binSize = (maxDuration - minDuration) / numBins;

        TimeBin[] bins = new TimeBin[numBins];

        for (Session session : sessions) {
            long duration = session.getEndTime().toEpochMilli() - session.getStartTime().toEpochMilli();
            int index = (int) ((duration - minDuration) / binSize);
            if (index >= 0 && index < numBins) {
                if (bins[index] == null) {
                    bins[index] = new TimeBin(minDuration + index * binSize, minDuration + (index + 1) * binSize, 1);
                } else {
                    bins[index].setCount(bins[index].getCount() + 1);
                }
            }
        }
        return List.of(bins);
    }
}
