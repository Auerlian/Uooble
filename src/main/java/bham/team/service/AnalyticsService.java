package bham.team.service;

import bham.team.domain.Page;
import bham.team.domain.Session;
import bham.team.domain.Society;
import bham.team.repository.AnalyticsRepository;
import bham.team.repository.PageRepository;
import bham.team.repository.SessionRepository;
import bham.team.service.dto.AnalyticsDTO;
import bham.team.service.dto.SiteWideAnalyticsDTO;
import bham.team.service.dto.SocietyAnalyticsDTO;
import bham.team.service.dto.SocietyAnalyticsDTO.TimeBin;
import bham.team.service.dto.SocietyAnalyticsDTO.TimeSeriesPoint;
import bham.team.service.dto.TopSocietiesByViewsDTO;
import bham.team.service.mapper.AnalyticsMapper;
import java.time.DayOfWeek;
import java.time.Instant;
import java.time.LocalDate;
import java.time.YearMonth;
import java.time.ZoneId;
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
        List<TimeSeriesPoint> last4Weeks = calculateViewsOverLastWeeks(sessions);
        List<TimeSeriesPoint> last12Months = calculateViewsOverLastMonths(sessions, 12);
        double avgTime = calculateAverageSessionDuration(sessions);
        List<TimeBin> distribution = calculateTimeBins(sessions, 8);

        return new SocietyAnalyticsDTO(last7Days, last4Weeks, last12Months, avgTime, distribution);
    }

    @Transactional(readOnly = true)
    public TopSocietiesByViewsDTO getTop5SocietiesByViews() {
        // Fetch all sessions
        List<Session> allSessions = sessionRepository.findAll();

        // Map Society entity → view count
        Map<Society, Long> viewCounts = new HashMap<>();
        for (Session session : allSessions) {
            Page page = session.getPage();
            if (page != null && page.getSociety() != null) {
                Society society = page.getSociety();
                viewCounts.merge(society, 1L, Long::sum);
            }
        }

        // Sort by descending view count
        List<Map.Entry<Society, Long>> sorted = viewCounts
            .entrySet()
            .stream()
            .sorted(Map.Entry.<Society, Long>comparingByValue().reversed())
            .toList();

        List<TopSocietiesByViewsDTO.SocietyViewCount> top5 = new ArrayList<>();
        long otherTotal = 0;

        for (int i = 0; i < sorted.size(); i++) {
            Map.Entry<Society, Long> entry = sorted.get(i);
            Society society = entry.getKey();
            long views = entry.getValue();

            if (i < 5) {
                top5.add(
                    new TopSocietiesByViewsDTO.SocietyViewCount(
                        society.getTitle(),
                        views,
                        society.getSocietyPicture(),
                        society.getSocietyPictureContentType()
                    )
                );
            } else {
                otherTotal += views;
            }
        }

        // "Other" category (aggregated)
        TopSocietiesByViewsDTO.SocietyViewCount other = new TopSocietiesByViewsDTO.SocietyViewCount("Other", otherTotal, null, null);

        // Build response DTO
        TopSocietiesByViewsDTO result = new TopSocietiesByViewsDTO();
        result.setTop5Societies(top5);
        result.setOther(other);

        return result;
    }

    @Transactional(readOnly = true)
    public SiteWideAnalyticsDTO getSiteWideAnalytics() {
        List<Session> sessions = sessionRepository.findAll();

        // BROWSER DISTRIBUTION
        Map<String, Long> browserDistribution = sessions
            .stream()
            .filter(s -> s.getBrowser() != null)
            .collect(Collectors.groupingBy(Session::getBrowser, Collectors.counting()));

        // DEVICE DISTRIBUTION
        Map<String, Long> deviceDistribution = sessions
            .stream()
            .filter(s -> s.getDeviceType() != null)
            .collect(Collectors.groupingBy(s -> s.getDeviceType().name(), Collectors.counting()));

        // UNIQUE VISITORS (based on IP) over last 7 days
        Instant sevenDaysAgo = Instant.now().minus(7, ChronoUnit.DAYS);
        long uniqueVisitors = sessions
            .stream()
            .filter(s -> s.getStartTime() != null && s.getStartTime().isAfter(sevenDaysAgo))
            .map(Session::getIpAddress)
            .filter(Objects::nonNull)
            .distinct()
            .count();

        // VIEWS OVER LAST 7 DAYS
        List<SocietyAnalyticsDTO.TimeSeriesPoint> last7DaysViews = calculateViewsOverLastDays(sessions, 7);

        return new SiteWideAnalyticsDTO(browserDistribution, deviceDistribution, uniqueVisitors, last7DaysViews);
    }

    private List<TimeSeriesPoint> calculateViewsOverLastDays(List<Session> sessions, int days) {
        Map<LocalDate, Integer> dailyCounts = new HashMap<>();

        ZoneId zoneId = ZoneId.systemDefault();
        LocalDate today = LocalDate.now(zoneId);

        for (Session session : sessions) {
            LocalDate sessionDate = session.getStartTime().atZone(zoneId).toLocalDate();

            long daysAgo = ChronoUnit.DAYS.between(sessionDate, today);

            if (daysAgo >= 0 && daysAgo < days) {
                dailyCounts.merge(sessionDate, 1, Integer::sum);
            }
        }

        List<TimeSeriesPoint> result = new ArrayList<>();
        for (int i = days - 1; i >= 0; i--) {
            LocalDate date = today.minusDays(i);
            int count = dailyCounts.getOrDefault(date, 0);
            result.add(new TimeSeriesPoint(date.toString(), count));
        }

        return result;
    }

    private List<TimeSeriesPoint> calculateViewsOverLastWeeks(List<Session> sessions) {
        int numberOfWeeks = 7;
        Map<LocalDate, Integer> weeklyCounts = new HashMap<>();

        // Get the current date and find the start of this week (Monday)
        ZoneId zoneId = ZoneId.systemDefault();
        LocalDate today = LocalDate.now(zoneId);
        LocalDate startOfThisWeek = today.with(DayOfWeek.MONDAY);

        for (Session session : sessions) {
            LocalDate sessionDate = session.getStartTime().atZone(zoneId).toLocalDate();
            LocalDate sessionWeekStart = sessionDate.with(DayOfWeek.MONDAY);

            long weeksAgo = ChronoUnit.WEEKS.between(sessionWeekStart, startOfThisWeek);

            if (weeksAgo >= 0 && weeksAgo < numberOfWeeks) {
                weeklyCounts.merge(sessionWeekStart, 1, Integer::sum);
            }
        }

        List<TimeSeriesPoint> result = new ArrayList<>();
        for (int i = numberOfWeeks - 1; i >= 0; i--) {
            LocalDate weekStart = startOfThisWeek.minusWeeks(i);
            int count = weeklyCounts.getOrDefault(weekStart, 0);
            result.add(new TimeSeriesPoint(weekStart.toString(), count));
        }

        return result;
    }

    private List<TimeSeriesPoint> calculateViewsOverLastMonths(List<Session> sessions, int months) {
        Map<YearMonth, Integer> monthlyCounts = new HashMap<>();

        ZoneId zoneId = ZoneId.systemDefault();
        YearMonth currentMonth = YearMonth.now(zoneId);

        for (Session session : sessions) {
            LocalDate sessionDate = session.getStartTime().atZone(zoneId).toLocalDate();
            YearMonth sessionMonth = YearMonth.from(sessionDate);

            long monthsAgo = ChronoUnit.MONTHS.between(sessionMonth, currentMonth);

            if (monthsAgo >= 0 && monthsAgo < months) {
                monthlyCounts.merge(sessionMonth, 1, Integer::sum);
            }
        }

        List<TimeSeriesPoint> result = new ArrayList<>();
        for (int i = months - 1; i >= 0; i--) {
            YearMonth month = currentMonth.minusMonths(i);
            int count = monthlyCounts.getOrDefault(month, 0);
            result.add(new TimeSeriesPoint(month.toString(), count)); // e.g., "2025-03"
        }

        return result;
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

        long minDurationSec = Long.MAX_VALUE;
        long maxDurationSec = Long.MIN_VALUE;

        List<Long> durationsSec = new ArrayList<>();
        for (Session session : sessions) {
            long durationMillis = session.getEndTime().toEpochMilli() - session.getStartTime().toEpochMilli();
            long durationSec = durationMillis / 1000;
            durationsSec.add(durationSec);
            minDurationSec = Math.min(minDurationSec, durationSec);
            maxDurationSec = Math.max(maxDurationSec, durationSec);
        }

        long range = maxDurationSec - minDurationSec;
        long binSize = range == 0 ? 1 : (long) Math.ceil((double) range / numBins);

        List<TimeBin> bins = new ArrayList<>(numBins);

        // Initialize all bins with count = 0
        for (int i = 0; i < numBins; i++) {
            long rangeStart = minDurationSec + i * binSize;
            long rangeEnd = rangeStart + binSize;
            bins.add(new TimeBin(rangeStart, rangeEnd, 0));
        }

        // Populate counts
        for (long duration : durationsSec) {
            int index = (int) ((duration - minDurationSec) / binSize);
            if (index >= numBins) index = numBins - 1; // Edge case: max duration
            TimeBin bin = bins.get(index);
            bin.setCount(bin.getCount() + 1);
        }

        return bins;
    }
}
