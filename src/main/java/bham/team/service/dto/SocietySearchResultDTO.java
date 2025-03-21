package bham.team.service.dto;

public class SocietySearchResultDTO {

    private Long id;
    private String title;
    private String tagline;
    private Double score;
    private byte[] logo;
    private String logoContentType;

    public SocietySearchResultDTO(Long id, String title, String tagline, Double score, byte[] logo, String logoContentType) {
        this.id = id;
        this.title = title;
        this.tagline = tagline;
        this.score = score;
        this.logo = logo;
        this.logoContentType = logoContentType;
    }

    public Long getId() {
        return id;
    }

    public String getTitle() {
        return title;
    }

    public String getTagline() {
        return tagline;
    }

    public Double getScore() {
        return score;
    }

    public byte[] getLogo() {
        return logo;
    }

    public String getLogoContentType() {
        return logoContentType;
    }
}
