package bham.team.service.dto;

import java.util.List;
import java.util.Map;

public class SiteWideAnalyticsDTO {

    private Map<String, Long> browserDistribution;
    private Map<String, Long> deviceDistribution;
    private long uniqueVisitorsLast7Days;
    private List<SocietyAnalyticsDTO.TimeSeriesPoint> last7DaysViews;

    public SiteWideAnalyticsDTO() {}

    public SiteWideAnalyticsDTO(
        Map<String, Long> browserDistribution,
        Map<String, Long> deviceDistribution,
        long uniqueVisitorsLast7Days,
        List<SocietyAnalyticsDTO.TimeSeriesPoint> last7DaysViews
    ) {
        this.browserDistribution = browserDistribution;
        this.deviceDistribution = deviceDistribution;
        this.uniqueVisitorsLast7Days = uniqueVisitorsLast7Days;
        this.last7DaysViews = last7DaysViews;
    }

    public Map<String, Long> getBrowserDistribution() {
        return browserDistribution;
    }

    public void setBrowserDistribution(Map<String, Long> browserDistribution) {
        this.browserDistribution = browserDistribution;
    }

    public Map<String, Long> getDeviceDistribution() {
        return deviceDistribution;
    }

    public void setDeviceDistribution(Map<String, Long> deviceDistribution) {
        this.deviceDistribution = deviceDistribution;
    }

    public long getUniqueVisitorsLast7Days() {
        return uniqueVisitorsLast7Days;
    }

    public void setUniqueVisitorsLast7Days(long uniqueVisitorsLast7Days) {
        this.uniqueVisitorsLast7Days = uniqueVisitorsLast7Days;
    }

    public List<SocietyAnalyticsDTO.TimeSeriesPoint> getLast7DaysViews() {
        return last7DaysViews;
    }

    public void setLast7DaysViews(List<SocietyAnalyticsDTO.TimeSeriesPoint> last7DaysViews) {
        this.last7DaysViews = last7DaysViews;
    }
}
