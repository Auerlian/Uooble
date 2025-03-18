package bham.team.service.dto;

import java.util.List;

public class SocietyAnalyticsDTO {

    // Nested DTOs
    public static class TimeSeriesPoint {

        private String label; // e.g. "2025-03-18" or "Week 1" or "Mar 2025"
        private int count;

        // Constructors, getters, setters
        public TimeSeriesPoint(String label, int count) {
            this.label = label;
            this.count = count;
        }

        public String getLabel() {
            return label;
        }

        public void setLabel(String label) {
            this.label = label;
        }

        public int getCount() {
            return count;
        }

        public void setCount(int count) {
            this.count = count;
        }
    }

    public static class TimeBin {

        private double rangeStart; // in seconds
        private double rangeEnd; // in seconds
        private int count;

        // Constructors, getters, setters
        public TimeBin(double rangeStart, double rangeEnd, int count) {
            this.rangeStart = rangeStart;
            this.rangeEnd = rangeEnd;
            this.count = count;
        }

        public double getRangeStart() {
            return rangeStart;
        }

        public void setRangeStart(double rangeStart) {
            this.rangeStart = rangeStart;
        }

        public double getRangeEnd() {
            return rangeEnd;
        }

        public void setRangeEnd(double rangeEnd) {
            this.rangeEnd = rangeEnd;
        }

        public int getCount() {
            return count;
        }

        public void setCount(int count) {
            this.count = count;
        }
    }

    // Main fields
    private List<TimeSeriesPoint> last7DaysViews;
    private List<TimeSeriesPoint> last4WeeksViews;
    private List<TimeSeriesPoint> last12MonthsViews;

    private double averageTimeSpentSeconds;

    private List<TimeBin> timeSpentDistributionBins;

    // Constructors, getters, setters
    public SocietyAnalyticsDTO(
        List<TimeSeriesPoint> last7DaysViews,
        List<TimeSeriesPoint> last4WeeksViews,
        List<TimeSeriesPoint> last12MonthsViews,
        double averageTimeSpentSeconds,
        List<TimeBin> timeSpentDistributionBins
    ) {
        this.last7DaysViews = last7DaysViews;
        this.last4WeeksViews = last4WeeksViews;
        this.last12MonthsViews = last12MonthsViews;
        this.averageTimeSpentSeconds = averageTimeSpentSeconds;
        this.timeSpentDistributionBins = timeSpentDistributionBins;
    }

    public List<TimeSeriesPoint> getLast7DaysViews() {
        return last7DaysViews;
    }

    public void setLast7DaysViews(List<TimeSeriesPoint> last7DaysViews) {
        this.last7DaysViews = last7DaysViews;
    }

    public List<TimeSeriesPoint> getLast4WeeksViews() {
        return last4WeeksViews;
    }

    public void setLast4WeeksViews(List<TimeSeriesPoint> last4WeeksViews) {
        this.last4WeeksViews = last4WeeksViews;
    }

    public List<TimeSeriesPoint> getLast12MonthsViews() {
        return last12MonthsViews;
    }

    public void setLast12MonthsViews(List<TimeSeriesPoint> last12MonthsViews) {
        this.last12MonthsViews = last12MonthsViews;
    }

    public double getAverageTimeSpentSeconds() {
        return averageTimeSpentSeconds;
    }

    public void setAverageTimeSpentSeconds(double averageTimeSpentSeconds) {
        this.averageTimeSpentSeconds = averageTimeSpentSeconds;
    }

    public List<TimeBin> getTimeSpentDistributionBins() {
        return timeSpentDistributionBins;
    }

    public void setTimeSpentDistributionBins(List<TimeBin> timeSpentDistributionBins) {
        this.timeSpentDistributionBins = timeSpentDistributionBins;
    }
}
