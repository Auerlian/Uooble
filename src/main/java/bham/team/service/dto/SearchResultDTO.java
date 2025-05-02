package bham.team.service.dto;

import java.math.BigDecimal;

public class SearchResultDTO {

    public enum SearchResultType {
        SOCIETY,
        EVENT,
    }

    private SearchResultType type;
    private Long id;
    private String title;
    private String subtitle; // tagline (society) or location (event)
    private Double score;

    private byte[] image;
    private String imageContentType;

    private Long societyId;
    private String societyTitle;

    // Event-specific fields
    private String date; // ISO string
    private BigDecimal duration; // in minutes
    private String price; // string to support formatting from BigDecimal

    public SearchResultDTO() {}

    public SearchResultDTO(
        SearchResultType type,
        Long id,
        String title,
        String subtitle,
        Double score,
        byte[] image,
        String imageContentType,
        Long societyId,
        String societyTitle,
        String date,
        BigDecimal duration,
        String price
    ) {
        this.type = type;
        this.id = id;
        this.title = title;
        this.subtitle = subtitle;
        this.score = score;
        this.image = image;
        this.imageContentType = imageContentType;
        this.societyId = societyId;
        this.societyTitle = societyTitle;
        this.date = date;
        this.duration = duration;
        this.price = price;
    }

    // Getters...

    public SearchResultType getType() {
        return type;
    }

    public Long getId() {
        return id;
    }

    public String getTitle() {
        return title;
    }

    public String getSubtitle() {
        return subtitle;
    }

    public Double getScore() {
        return score;
    }

    public byte[] getImage() {
        return image;
    }

    public String getImageContentType() {
        return imageContentType;
    }

    public Long getSocietyId() {
        return societyId;
    }

    public String getSocietyTitle() {
        return societyTitle;
    }

    public String getDate() {
        return date;
    }

    public BigDecimal getDuration() {
        return duration;
    }

    public String getPrice() {
        return price;
    }
}
