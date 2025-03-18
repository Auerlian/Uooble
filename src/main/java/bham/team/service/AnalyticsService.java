package bham.team.service;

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
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.*;
import java.util.stream.Collectors;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class AnalyticsService {

    private static final Logger LOG = LoggerFactory.getLogger(AnalyticsService.class);

    private final AnalyticsRepository analyticsRepository;
    private final AnalyticsMapper analyticsMapper;
    private final PageRepository pageRepository;
    private final SessionRepository sessionRepository;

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

    public AnalyticsDTO save(AnalyticsDTO analyticsDTO) {
        LOG.debug("Request to save Analytics : {}", analyticsDTO);
        return analyticsMapper.toDto(analyticsRepository.save(analyticsMapper.toEntity(analyticsDTO)));
    }

    @Transactional(readOnly = true)
    public List<AnalyticsDTO> findAll() {
        LOG.debug("Request to get all Analytics");
        return analyticsRepository.findAll().stream().map(analyticsMapper::toDto).collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public Optional<AnalyticsDTO> findOne(Long id) {
        LOG.debug("Request to get Analytics : {}", id);
        return analyticsRepository.findById(id).map(analyticsMapper::toDto);
    }

    public void delete(Long id) {
        LOG.debug("Request to delete Analytics : {}", id);
        analyticsRepository.deleteById(id);
    }

    @Transactional(readOnly = true)
    public SocietyAnalyticsDTO getSocietyAnalytics(Long societyId) {
        List<Page> societyPages = pageRepository.findBySocietyId(societyId);
        if (societyPages.isEmpty()) {
            return new SocietyAnalyticsDTO(List.of(), List.of(), List.of(), 0, List.of());
        }

        List<Session> sessions = sessionRepository.findAllByPageIn(societyPages);

        List<TimeSeriesPoint> last7Days = calculateViewsOverLastDays(sessions, 7);
        List<TimeSeriesPoint> last4Weeks = calculateViewsOverLastWeeks(sessions, 4);
        List<TimeSeriesPoint> last12Months = calculateViewsOverLastMonths(sessions, 12);
        double avgTime = calculateAverageSessionDuration(sessions);
        List<TimeBin> distribution = calculateTimeBins(sessions, 8);

        return new SocietyAnalyticsDTO(last7Days, last4Weeks, last12Months, avgTime, distribution);
    }

    private List<TimeSeriesPoint> calculateViewsOverLastDays(List<Session> sessions, int days) {
        Instant today = Instant.now().truncatedTo(ChronoUnit.DAYS);
        TimeSeriesPoint[] points = new TimeSeriesPoint[days];

        for (Session session : sessions) {
            Instant start = session.getStartTime();
            long delta = today.toEpochMilli() - start.toEpochMilli();
            if (delta >= 0 && delta < days * 24L * 60 * 60 * 1000) {
                int index = (int) (delta / (24L * 60 * 60 * 1000));
                if (points[index] == null) {
                    points[index] = new TimeSeriesPoint("Day -" + index, 1);
                } else {
                    points[index].setCount(points[index].getCount() + 1);
                }
            }
        }

        return Arrays.stream(points).filter(Objects::nonNull).collect(Collectors.toList());
    }

    private List<TimeSeriesPoint> calculateViewsOverLastWeeks(List<Session> sessions, int weeks) {
        Instant today = Instant.now().truncatedTo(ChronoUnit.DAYS);
        TimeSeriesPoint[] points = new TimeSeriesPoint[weeks];

        for (Session session : sessions) {
            Instant start = session.getStartTime();
            long delta = today.toEpochMilli() - start.toEpochMilli();
            if (delta >= 0 && delta < weeks * 7L * 24 * 60 * 60 * 1000) {
                int index = (int) (delta / (7L * 24 * 60 * 60 * 1000));
                if (points[index] == null) {
                    points[index] = new TimeSeriesPoint("Week -" + index, 1);
                } else {
                    points[index].setCount(points[index].getCount() + 1);
                }
            }
        }

        return Arrays.stream(points).filter(Objects::nonNull).collect(Collectors.toList());
    }

    private List<TimeSeriesPoint> calculateViewsOverLastMonths(List<Session> sessions, int months) {
        Instant today = Instant.now().truncatedTo(ChronoUnit.DAYS);
        TimeSeriesPoint[] points = new TimeSeriesPoint[months];

        for (Session session : sessions) {
            Instant start = session.getStartTime();
            long delta = today.toEpochMilli() - start.toEpochMilli();
            if (delta >= 0 && delta < months * 30L * 24 * 60 * 60 * 1000) {
                int index = (int) (delta / (30L * 24 * 60 * 60 * 1000));
                if (points[index] == null) {
                    points[index] = new TimeSeriesPoint("Month -" + index, 1);
                } else {
                    points[index].setCount(points[index].getCount() + 1);
                }
            }
        }

        return Arrays.stream(points).filter(Objects::nonNull).collect(Collectors.toList());
    }

    private double calculateAverageSessionDuration(List<Session> sessions) {
        if (sessions.isEmpty()) return 0.0;

        double totalDuration = 0;
        for (Session session : sessions) {
            totalDuration += session.getEndTime().toEpochMilli() - session.getStartTime().toEpochMilli();
        }

        return totalDuration / sessions.size() / 1000.0; // return in seconds
    }

    private List<TimeBin> calculateTimeBins(List<Session> sessions, int numBins) {
        if (sessions.isEmpty()) return List.of();

        long minDuration = Long.MAX_VALUE;
        long maxDuration = Long.MIN_VALUE;

        List<Long> durations = new ArrayList<>();
        for (Session session : sessions) {
            long duration = session.getEndTime().toEpochMilli() - session.getStartTime().toEpochMilli();
            durations.add(duration);
            minDuration = Math.min(minDuration, duration);
            maxDuration = Math.max(maxDuration, duration);
        }

        long range = maxDuration - minDuration;
        long binSize = range == 0 ? 1 : range / numBins;

        TimeBin[] bins = new TimeBin[numBins];

        for (long duration : durations) {
            int index = range == 0 ? 0 : (int) ((duration - minDuration) / binSize);
            if (index >= numBins) index = numBins - 1;

            if (bins[index] == null) {
                double start = (minDuration + index * binSize) / 1000.0;
                double end = (minDuration + (index + 1) * binSize) / 1000.0;
                bins[index] = new TimeBin(start, end, 1);
            } else {
                bins[index].setCount(bins[index].getCount() + 1);
            }
        }

        return Arrays.stream(bins).filter(Objects::nonNull).collect(Collectors.toList());
    }
}
