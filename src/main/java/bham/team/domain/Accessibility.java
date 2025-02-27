package bham.team.domain;

import bham.team.domain.enumeration.FontSize;
import bham.team.domain.enumeration.LandingPage;
import bham.team.domain.enumeration.Language;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.io.Serializable;
import java.util.HashSet;
import java.util.Set;
import org.hibernate.annotations.Cache;
import org.hibernate.annotations.CacheConcurrencyStrategy;

/**
 * A Accessibility.
 */
@Entity
@Table(name = "accessibility")
@Cache(usage = CacheConcurrencyStrategy.READ_WRITE)
@SuppressWarnings("common-java:DuplicatedBlocks")
public class Accessibility implements Serializable {

    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "sequenceGenerator")
    @SequenceGenerator(name = "sequenceGenerator")
    @Column(name = "id")
    private Long id;

    @NotNull
    @Column(name = "dark_mode", nullable = false)
    private Boolean darkMode;

    @NotNull
    @Column(name = "high_contrast", nullable = false)
    private Boolean highContrast;

    @NotNull
    @Column(name = "reduced_motion", nullable = false)
    private Boolean reducedMotion;

    @NotNull
    @Enumerated(EnumType.STRING)
    @Column(name = "landing_page", nullable = false)
    private LandingPage landingPage;

    @NotNull
    @Enumerated(EnumType.STRING)
    @Column(name = "language", nullable = false)
    private Language language;

    @NotNull
    @Enumerated(EnumType.STRING)
    @Column(name = "font_size", nullable = false)
    private FontSize fontSize;

    @OneToMany(fetch = FetchType.LAZY, mappedBy = "accessibility")
    @Cache(usage = CacheConcurrencyStrategy.READ_WRITE)
    @JsonIgnoreProperties(value = { "preferences", "sessions", "searches", "memberships", "accessibility", "admin" }, allowSetters = true)
    private Set<TeamProUser> users = new HashSet<>();

    // jhipster-needle-entity-add-field - JHipster will add fields here

    public Long getId() {
        return this.id;
    }

    public Accessibility id(Long id) {
        this.setId(id);
        return this;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Boolean getDarkMode() {
        return this.darkMode;
    }

    public Accessibility darkMode(Boolean darkMode) {
        this.setDarkMode(darkMode);
        return this;
    }

    public void setDarkMode(Boolean darkMode) {
        this.darkMode = darkMode;
    }

    public Boolean getHighContrast() {
        return this.highContrast;
    }

    public Accessibility highContrast(Boolean highContrast) {
        this.setHighContrast(highContrast);
        return this;
    }

    public void setHighContrast(Boolean highContrast) {
        this.highContrast = highContrast;
    }

    public Boolean getReducedMotion() {
        return this.reducedMotion;
    }

    public Accessibility reducedMotion(Boolean reducedMotion) {
        this.setReducedMotion(reducedMotion);
        return this;
    }

    public void setReducedMotion(Boolean reducedMotion) {
        this.reducedMotion = reducedMotion;
    }

    public LandingPage getLandingPage() {
        return this.landingPage;
    }

    public Accessibility landingPage(LandingPage landingPage) {
        this.setLandingPage(landingPage);
        return this;
    }

    public void setLandingPage(LandingPage landingPage) {
        this.landingPage = landingPage;
    }

    public Language getLanguage() {
        return this.language;
    }

    public Accessibility language(Language language) {
        this.setLanguage(language);
        return this;
    }

    public void setLanguage(Language language) {
        this.language = language;
    }

    public FontSize getFontSize() {
        return this.fontSize;
    }

    public Accessibility fontSize(FontSize fontSize) {
        this.setFontSize(fontSize);
        return this;
    }

    public void setFontSize(FontSize fontSize) {
        this.fontSize = fontSize;
    }

    public Set<TeamProUser> getUsers() {
        return this.users;
    }

    public void setUsers(Set<TeamProUser> teamProUsers) {
        if (this.users != null) {
            this.users.forEach(i -> i.setAccessibility(null));
        }
        if (teamProUsers != null) {
            teamProUsers.forEach(i -> i.setAccessibility(this));
        }
        this.users = teamProUsers;
    }

    public Accessibility users(Set<TeamProUser> teamProUsers) {
        this.setUsers(teamProUsers);
        return this;
    }

    public Accessibility addUser(TeamProUser teamProUser) {
        this.users.add(teamProUser);
        teamProUser.setAccessibility(this);
        return this;
    }

    public Accessibility removeUser(TeamProUser teamProUser) {
        this.users.remove(teamProUser);
        teamProUser.setAccessibility(null);
        return this;
    }

    // jhipster-needle-entity-add-getters-setters - JHipster will add getters and setters here

    @Override
    public boolean equals(Object o) {
        if (this == o) {
            return true;
        }
        if (!(o instanceof Accessibility)) {
            return false;
        }
        return getId() != null && getId().equals(((Accessibility) o).getId());
    }

    @Override
    public int hashCode() {
        // see https://vladmihalcea.com/how-to-implement-equals-and-hashcode-using-the-jpa-entity-identifier/
        return getClass().hashCode();
    }

    // prettier-ignore
    @Override
    public String toString() {
        return "Accessibility{" +
            "id=" + getId() +
            ", darkMode='" + getDarkMode() + "'" +
            ", highContrast='" + getHighContrast() + "'" +
            ", reducedMotion='" + getReducedMotion() + "'" +
            ", landingPage='" + getLandingPage() + "'" +
            ", language='" + getLanguage() + "'" +
            ", fontSize='" + getFontSize() + "'" +
            "}";
    }
}
