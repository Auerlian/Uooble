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

        private byte[] societyPicture;
        private String societyPictureContentType;

        public SocietyViewCount() {}

        public SocietyViewCount(String societyName, long views, byte[] societyPicture, String societyPictureContentType) {
            this.societyName = societyName;
            this.views = views;
            this.societyPicture = societyPicture;
            this.societyPictureContentType = societyPictureContentType;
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
            return societyPicture;
        }

        public void setSocietyPicture(byte[] societyPicture) {
            this.societyPicture = societyPicture;
        }

        public String getSocietyPictureContentType() {
            return societyPictureContentType;
        }

        public void setSocietyPictureContentType(String contentType) {
            this.societyPictureContentType = contentType;
        }

        // Optional helper for the frontend
        public String getSocietyPictureBase64() {
            if (societyPicture == null || societyPictureContentType == null) return null;
            return "data:" + societyPictureContentType + ";base64," + Base64.getEncoder().encodeToString(societyPicture);
        }
    }
}
