package bham.team.service.dto;

import bham.team.domain.enumeration.SocietyCategory;
import java.time.Instant;
import java.util.List;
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

    private SocietyCategory category;
    private Boolean active;

    // Event-specific fields
    private String date; // ISO string
    private BigDecimal duration; // in minutes
    private String price; // string to support formatting from BigDecimal

    public SearchResultDTO() {}

    private List<String> keywords;
    private Instant nextEventDate;
    private Boolean isMember;
    private Boolean isFaved;
    private Float rating;

    public SearchResultDTO(
        SearchResultType type,
        Long id,
        String title,
        String subtitle,
        Double score,
        byte[] image,
        String imageContentType,
        SocietyCategory category,
        Boolean active,
        List<String> keywords,
        Instant nextEventDate,
        Boolean isMember,
        Boolean isFaved,
        Long societyId,
        String societyTitle,
        String date,
        Float rating,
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
        this.category = category;
        this.active = active;

        this.keywords = keywords;
        this.nextEventDate = nextEventDate;
        this.isMember = isMember;
        this.isFaved = isFaved;

        this.societyId = societyId;
        this.societyTitle = societyTitle;

        this.date = date;
        this.duration = duration;
        this.price = price;
        this.rating = rating;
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

    public SocietyCategory getCategory() {
        return category;
    }

    public Boolean getActive() {
        return active;
    }

    public List<String> getKeywords() {
        return keywords;
    }

    public Instant getNextEventDate() {
        return nextEventDate;
    }

    public Boolean getIsMember() {
        return isMember;
    }

    public Boolean getIsFaved() {
        return isFaved;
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

    public Float getrating() {
        return rating;
    }
}
