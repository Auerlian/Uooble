package bham.team.service.dto;

import bham.team.domain.Society;
import java.io.Serializable;
import java.util.List;
import java.util.stream.Collectors;

public class SocietyDTO implements Serializable {

    private Long id;
    private String title;
    private String tagline;
    private String email;
    private List<SocialMediaProfileDTO> socialMediaProfiles;

    // Constructor from entity
    public SocietyDTO(Society society) {
        this.id = society.getId();
        this.title = society.getTitle();
        this.tagline = society.getTagline();
        this.email = society.getEmail();
        this.socialMediaProfiles = society.getSocialMediaProfiles().stream().map(SocialMediaProfileDTO::new).collect(Collectors.toList());
    }

    public SocietyDTO() {
        // Default constructor
    }

    // Getters and setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getTagline() {
        return tagline;
    }

    public void setTagline(String tagline) {
        this.tagline = tagline;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public List<SocialMediaProfileDTO> getSocialMediaProfiles() {
        return socialMediaProfiles;
    }

    public void setSocialMediaProfiles(List<SocialMediaProfileDTO> socialMediaProfiles) {
        this.socialMediaProfiles = socialMediaProfiles;
    }
}
