package bham.team.service.dto;

import java.io.Serializable;
import java.util.List;

public class TopSocietiesByViewsDTO {

    private List<SocietyViewCount> top5Societies;
    private SocietyViewCount other;

    // Getters and setters

    public List<SocietyViewCount> getTop5Societies() {
        return top5Societies;
    }

    public void setTop5Societies(List<SocietyViewCount> top5Societies) {
        this.top5Societies = top5Societies;
    }

    public SocietyViewCount getOther() {
        return other;
    }

    public void setOther(SocietyViewCount other) {
        this.other = other;
    }

    // Inner DTO class for society name + views
    public static class SocietyViewCount {

        private String societyName;
        private long views;

        public SocietyViewCount() {}

        public SocietyViewCount(String societyName, long views) {
            this.societyName = societyName;
            this.views = views;
        }

        public String getSocietyName() {
            return societyName;
        }

        public void setSocietyName(String societyName) {
            this.societyName = societyName;
        }

        public long getViews() {
            return views;
        }

        public void setViews(long views) {
            this.views = views;
        }
    }
}
