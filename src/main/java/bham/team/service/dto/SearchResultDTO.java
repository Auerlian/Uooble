package bham.team.service.dto;

public class SearchResultDTO {

    public enum SearchResultType {
        SOCIETY,
        EVENT,
    }

    private SearchResultType type;
    private Long id;
    private String title;
    private String subtitle; // tagline for society, location for event
    private String description; // event desc or null
    private Double score;

    private byte[] image;
    private String imageContentType;

    // Optional: Include parent society info for events
    private Long societyId;
    private String societyTitle;

    private String date; // ISO string for event date

    public SearchResultDTO() {}

    public SearchResultDTO(
        SearchResultType type,
        Long id,
        String title,
        String subtitle,
        String description,
        Double score,
        byte[] image,
        String imageContentType,
        Long societyId,
        String societyTitle,
        String date
    ) {
        this.type = type;
        this.id = id;
        this.title = title;
        this.subtitle = subtitle;
        this.description = description;
        this.score = score;
        this.image = image;
        this.imageContentType = imageContentType;
        this.societyId = societyId;
        this.societyTitle = societyTitle;
        this.date = date;
    }

    // Getters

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

    public String getDescription() {
        return description;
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
}
