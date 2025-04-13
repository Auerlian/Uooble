package bham.team.domain;

import bham.team.domain.enumeration.SocietyCategory;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.io.Serializable;
import java.util.HashSet;
import java.util.Set;
import org.hibernate.annotations.Cache;
import org.hibernate.annotations.CacheConcurrencyStrategy;

/**
 * A Society.
 */
@Entity
@Table(name = "society")
@Cache(usage = CacheConcurrencyStrategy.READ_WRITE)
@SuppressWarnings("common-java:DuplicatedBlocks")
public class Society implements Serializable {

    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "sequenceGenerator")
    @SequenceGenerator(name = "sequenceGenerator")
    @Column(name = "id")
    private Long id;

    @NotNull
    @Column(name = "title", nullable = false)
    private String title;

    @Column(name = "tagline")
    private String tagline;

    @Lob
    @Column(name = "description")
    private String description;

    @NotNull
    @Column(name = "email", nullable = false, unique = true)
    private String email;

    @Lob
    @Column(name = "logo")
    private byte[] logo;

    @Column(name = "logo_content_type")
    private String logoContentType;

    @Lob
    @Column(name = "society_picture")
    private byte[] societyPicture;

    @Column(name = "society_picture_content_type")
    private String societyPictureContentType;

    @Column(name = "search_info")
    private String searchInfo;

    @Column(name = "website")
    private String website;

    @Column(name = "active")
    private Boolean active;

    @Column(name = "rating_average")
    private Float ratingAverage;

    @Enumerated(EnumType.STRING)
    @Column(name = "category")
    private SocietyCategory category;

    @Lob
    @Column(name = "keywords")
    private String keywords;

    @OneToMany(fetch = FetchType.EAGER, mappedBy = "society")
    @Cache(usage = CacheConcurrencyStrategy.READ_WRITE)
    @JsonIgnoreProperties(value = { "society" }, allowSetters = true)
    private Set<SocialMediaProfile> socialMediaProfiles = new HashSet<>();

    @OneToMany(fetch = FetchType.EAGER, mappedBy = "society")
    @Cache(usage = CacheConcurrencyStrategy.READ_WRITE)
    @JsonIgnoreProperties(value = { "society" }, allowSetters = true)
    private Set<SocietyFeedback> feedbacks = new HashSet<>();

    @OneToMany(fetch = FetchType.EAGER, mappedBy = "society")
    @Cache(usage = CacheConcurrencyStrategy.READ_WRITE)
    @JsonIgnoreProperties(value = { "society" }, allowSetters = true)
    private Set<Event> events = new HashSet<>();

    @OneToMany(fetch = FetchType.LAZY, mappedBy = "society")
    @Cache(usage = CacheConcurrencyStrategy.READ_WRITE)
    @JsonIgnoreProperties(value = { "society" }, allowSetters = true)
    private Set<Page> pages = new HashSet<>();

    @OneToMany(fetch = FetchType.EAGER, mappedBy = "society")
    @Cache(usage = CacheConcurrencyStrategy.READ_WRITE)
    @JsonIgnoreProperties(value = { "society", "user" }, allowSetters = true)
    private Set<SocietyMembership> memberships = new HashSet<>();

    @ManyToMany(fetch = FetchType.EAGER)
    @JoinTable(
        name = "rel_society__tags",
        joinColumns = @JoinColumn(name = "society_id"),
        inverseJoinColumns = @JoinColumn(name = "tags_id")
    )
    @Cache(usage = CacheConcurrencyStrategy.READ_WRITE)
    @JsonIgnoreProperties(value = { "societies" }, allowSetters = true)
    private Set<Tag> tags = new HashSet<>();

    @ManyToMany(fetch = FetchType.EAGER, mappedBy = "favorites")
    @Cache(usage = CacheConcurrencyStrategy.READ_WRITE)
    @JsonIgnoreProperties(
        value = { "accessibility", "preferences", "sessions", "searches", "memberships", "favorites", "admin", "teamAdmin" },
        allowSetters = true
    )
    private Set<TeamProUser> favoritebyusers = new HashSet<>();

    // jhipster-needle-entity-add-field - JHipster will add fields here

    public Long getId() {
        return this.id;
    }

    public Society id(Long id) {
        this.setId(id);
        return this;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTitle() {
        return this.title;
    }

    public Society title(String title) {
        this.setTitle(title);
        return this;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getTagline() {
        return this.tagline;
    }

    public Society tagline(String tagline) {
        this.setTagline(tagline);
        return this;
    }

    public void setTagline(String tagline) {
        this.tagline = tagline;
    }

    public String getDescription() {
        return this.description;
    }

    public Society description(String description) {
        this.setDescription(description);
        return this;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getEmail() {
        return this.email;
    }

    public Society email(String email) {
        this.setEmail(email);
        return this;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public byte[] getLogo() {
        return this.logo;
    }

    public Society logo(byte[] logo) {
        this.setLogo(logo);
        return this;
    }

    public void setLogo(byte[] logo) {
        this.logo = logo;
    }

    public String getLogoContentType() {
        return this.logoContentType;
    }

    public Society logoContentType(String logoContentType) {
        this.logoContentType = logoContentType;
        return this;
    }

    public void setLogoContentType(String logoContentType) {
        this.logoContentType = logoContentType;
    }

    public byte[] getSocietyPicture() {
        return this.societyPicture;
    }

    public Society societyPicture(byte[] societyPicture) {
        this.setSocietyPicture(societyPicture);
        return this;
    }

    public void setSocietyPicture(byte[] societyPicture) {
        this.societyPicture = societyPicture;
    }

    public String getSocietyPictureContentType() {
        return this.societyPictureContentType;
    }

    public Society societyPictureContentType(String societyPictureContentType) {
        this.societyPictureContentType = societyPictureContentType;
        return this;
    }

    public void setSocietyPictureContentType(String societyPictureContentType) {
        this.societyPictureContentType = societyPictureContentType;
    }

    public String getSearchInfo() {
        return this.searchInfo;
    }

    public Society searchInfo(String searchInfo) {
        this.setSearchInfo(searchInfo);
        return this;
    }

    public void setSearchInfo(String searchInfo) {
        this.searchInfo = searchInfo;
    }

    public String getWebsite() {
        return this.website;
    }

    public Society website(String website) {
        this.setWebsite(website);
        return this;
    }

    public void setWebsite(String website) {
        this.website = website;
    }

    public Boolean getActive() {
        return this.active;
    }

    public Society active(Boolean active) {
        this.setActive(active);
        return this;
    }

    public void setActive(Boolean active) {
        this.active = active;
    }

    public Float getRatingAverage() {
        return this.ratingAverage;
    }

    public Society ratingAverage(Float ratingAverage) {
        this.setRatingAverage(ratingAverage);
        return this;
    }

    public void setRatingAverage(Float ratingAverage) {
        this.ratingAverage = ratingAverage;
    }

    public SocietyCategory getCategory() {
        return this.category;
    }

    public Society category(SocietyCategory category) {
        this.setCategory(category);
        return this;
    }

    public void setCategory(SocietyCategory category) {
        this.category = category;
    }

    public String getKeywords() {
        return this.keywords;
    }

    public Society keywords(String keywords) {
        this.setKeywords(keywords);
        return this;
    }

    public void setKeywords(String keywords) {
        this.keywords = keywords;
    }

    public Set<SocialMediaProfile> getSocialMediaProfiles() {
        return this.socialMediaProfiles;
    }

    public void setSocialMediaProfiles(Set<SocialMediaProfile> socialMediaProfiles) {
        if (this.socialMediaProfiles != null) {
            this.socialMediaProfiles.forEach(i -> i.setSociety(null));
        }
        if (socialMediaProfiles != null) {
            socialMediaProfiles.forEach(i -> i.setSociety(this));
        }
        this.socialMediaProfiles = socialMediaProfiles;
    }

    public Society socialMediaProfiles(Set<SocialMediaProfile> socialMediaProfiles) {
        this.setSocialMediaProfiles(socialMediaProfiles);
        return this;
    }

    public Society addSocialMediaProfiles(SocialMediaProfile socialMediaProfile) {
        this.socialMediaProfiles.add(socialMediaProfile);
        socialMediaProfile.setSociety(this);
        return this;
    }

    public Society removeSocialMediaProfiles(SocialMediaProfile socialMediaProfile) {
        this.socialMediaProfiles.remove(socialMediaProfile);
        socialMediaProfile.setSociety(null);
        return this;
    }

    public Set<SocietyFeedback> getFeedbacks() {
        return this.feedbacks;
    }

    public void setFeedbacks(Set<SocietyFeedback> societyFeedbacks) {
        if (this.feedbacks != null) {
            this.feedbacks.forEach(i -> i.setSociety(null));
        }
        if (societyFeedbacks != null) {
            societyFeedbacks.forEach(i -> i.setSociety(this));
        }
        this.feedbacks = societyFeedbacks;
    }

    public Society feedbacks(Set<SocietyFeedback> societyFeedbacks) {
        this.setFeedbacks(societyFeedbacks);
        return this;
    }

    public Society addFeedbacks(SocietyFeedback societyFeedback) {
        this.feedbacks.add(societyFeedback);
        societyFeedback.setSociety(this);
        return this;
    }

    public Society removeFeedbacks(SocietyFeedback societyFeedback) {
        this.feedbacks.remove(societyFeedback);
        societyFeedback.setSociety(null);
        return this;
    }

    public Set<Event> getEvents() {
        return this.events;
    }

    public void setEvents(Set<Event> events) {
        if (this.events != null) {
            this.events.forEach(i -> i.setSociety(null));
        }
        if (events != null) {
            events.forEach(i -> i.setSociety(this));
        }
        this.events = events;
    }

    public Society events(Set<Event> events) {
        this.setEvents(events);
        return this;
    }

    public Society addEvents(Event event) {
        this.events.add(event);
        event.setSociety(this);
        return this;
    }

    public Society removeEvents(Event event) {
        this.events.remove(event);
        event.setSociety(null);
        return this;
    }

    public Set<Page> getPages() {
        return this.pages;
    }

    public void setPages(Set<Page> pages) {
        if (this.pages != null) {
            this.pages.forEach(i -> i.setSociety(null));
        }
        if (pages != null) {
            pages.forEach(i -> i.setSociety(this));
        }
        this.pages = pages;
    }

    public Society pages(Set<Page> pages) {
        this.setPages(pages);
        return this;
    }

    public Society addPages(Page page) {
        this.pages.add(page);
        page.setSociety(this);
        return this;
    }

    public Society removePages(Page page) {
        this.pages.remove(page);
        page.setSociety(null);
        return this;
    }

    public Set<SocietyMembership> getMemberships() {
        return this.memberships;
    }

    public void setMemberships(Set<SocietyMembership> societyMemberships) {
        if (this.memberships != null) {
            this.memberships.forEach(i -> i.setSociety(null));
        }
        if (societyMemberships != null) {
            societyMemberships.forEach(i -> i.setSociety(this));
        }
        this.memberships = societyMemberships;
    }

    public Society memberships(Set<SocietyMembership> societyMemberships) {
        this.setMemberships(societyMemberships);
        return this;
    }

    public Society addMemberships(SocietyMembership societyMembership) {
        this.memberships.add(societyMembership);
        societyMembership.setSociety(this);
        return this;
    }

    public Society removeMemberships(SocietyMembership societyMembership) {
        this.memberships.remove(societyMembership);
        societyMembership.setSociety(null);
        return this;
    }

    public Set<Tag> getTags() {
        return this.tags;
    }

    public void setTags(Set<Tag> tags) {
        this.tags = tags;
    }

    public Society tags(Set<Tag> tags) {
        this.setTags(tags);
        return this;
    }

    public Society addTags(Tag tag) {
        this.tags.add(tag);
        return this;
    }

    public Society removeTags(Tag tag) {
        this.tags.remove(tag);
        return this;
    }

    public Set<TeamProUser> getFavoritebyusers() {
        return this.favoritebyusers;
    }

    public void setFavoritebyusers(Set<TeamProUser> teamProUsers) {
        if (this.favoritebyusers != null) {
            this.favoritebyusers.forEach(i -> i.removeFavorite(this));
        }
        if (teamProUsers != null) {
            teamProUsers.forEach(i -> i.addFavorite(this));
        }
        this.favoritebyusers = teamProUsers;
    }

    public Society favoritebyusers(Set<TeamProUser> teamProUsers) {
        this.setFavoritebyusers(teamProUsers);
        return this;
    }

    public Society addFavoritebyuser(TeamProUser teamProUser) {
        this.favoritebyusers.add(teamProUser);
        teamProUser.getFavorites().add(this);
        return this;
    }

    public Society removeFavoritebyuser(TeamProUser teamProUser) {
        this.favoritebyusers.remove(teamProUser);
        teamProUser.getFavorites().remove(this);
        return this;
    }

    // jhipster-needle-entity-add-getters-setters - JHipster will add getters and setters here

    @Override
    public boolean equals(Object o) {
        if (this == o) {
            return true;
        }
        if (!(o instanceof Society)) {
            return false;
        }
        return getId() != null && getId().equals(((Society) o).getId());
    }

    @Override
    public int hashCode() {
        // see https://vladmihalcea.com/how-to-implement-equals-and-hashcode-using-the-jpa-entity-identifier/
        return getClass().hashCode();
    }

    // prettier-ignore
    @Override
    public String toString() {
        return "Society{" +
            "id=" + getId() +
            ", title='" + getTitle() + "'" +
            ", tagline='" + getTagline() + "'" +
            ", description='" + getDescription() + "'" +
            ", email='" + getEmail() + "'" +
            ", logo='" + getLogo() + "'" +
            ", logoContentType='" + getLogoContentType() + "'" +
            ", societyPicture='" + getSocietyPicture() + "'" +
            ", societyPictureContentType='" + getSocietyPictureContentType() + "'" +
            ", searchInfo='" + getSearchInfo() + "'" +
            ", website='" + getWebsite() + "'" +
            ", active='" + getActive() + "'" +
            ", ratingAverage=" + getRatingAverage() +
            ", category='" + getCategory() + "'" +
            ", keywords='" + getKeywords() + "'" +
            "}";
    }
}
