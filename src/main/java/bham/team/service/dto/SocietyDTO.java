package bham.team.service.dto;

import java.io.Serializable;

public class SocietyDTO implements Serializable {

    private Long id;
    private String title;
    private String tagline;
    private String email;

    // 可按需添加更多字段，如 category, logo, website, ratingAverage 等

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
}
