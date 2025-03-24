package bham.team.service.dto;

import java.io.Serializable;
import java.util.Base64;
import java.util.List;

public class TopSocietiesByViewsDTO {

    private List<SocietyViewCount> top5Societies;
    private SocietyViewCount other;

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

    public static class SocietyViewCount implements Serializable {

        private String societyName;
        private long views;

        private byte[] logo;
        private String logoContentType;

        public SocietyViewCount() {}

        public SocietyViewCount(String societyName, long views, byte[] logo, String logoContentType) {
            this.societyName = societyName;
            this.views = views;
            this.logo = logo;
            this.logoContentType = logoContentType;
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

        public byte[] getSocietyPicture() {
            return logo;
        }

        public void setSocietyPicture(byte[] logo) {
            this.logo = logo;
        }

        public String getSocietyPictureContentType() {
            return logoContentType;
        }

        public void setSocietyPictureContentType(String contentType) {
            this.logoContentType = contentType;
        }

        // Optional helper for the frontend
        public String getSocietyPictureBase64() {
            if (logo == null || logoContentType == null) return null;
            return "data:" + logoContentType + ";base64," + Base64.getEncoder().encodeToString(logo);
        }
    }
}
