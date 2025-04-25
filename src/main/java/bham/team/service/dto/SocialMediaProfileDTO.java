package bham.team.service.dto;

import bham.team.domain.SocialMediaProfile;
import bham.team.domain.enumeration.SocialMediaPlatform;
import java.io.Serializable;

public class SocialMediaProfileDTO implements Serializable {

    private Long id;
    private SocialMediaPlatform type;
    private String url;

    public SocialMediaProfileDTO(SocialMediaProfile profile) {
        this.id = profile.getId();
        this.type = profile.getType();
        this.url = profile.getUrl();
    }

    public SocialMediaProfileDTO() {
        // Default constructor
    }

    // Getters and setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public SocialMediaPlatform getType() {
        return type;
    }

    public void setType(SocialMediaPlatform type) {
        this.type = type;
    }

    public String getUrl() {
        return url;
    }

    public void setUrl(String url) {
        this.url = url;
    }
}
