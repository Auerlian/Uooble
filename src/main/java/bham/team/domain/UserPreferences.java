package bham.team.domain;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.io.Serializable;
import java.time.Instant;
import org.hibernate.annotations.Cache;
import org.hibernate.annotations.CacheConcurrencyStrategy;

/**
 * A UserPreferences.
 */
@Entity
@Table(name = "user_preferences")
@Cache(usage = CacheConcurrencyStrategy.READ_WRITE)
@SuppressWarnings("common-java:DuplicatedBlocks")
public class UserPreferences implements Serializable {

    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "sequenceGenerator")
    @SequenceGenerator(name = "sequenceGenerator")
    @Column(name = "id")
    private Long id;

    @NotNull
    @Column(name = "preferred_categories", nullable = false)
    private String preferredCategories;

    @NotNull
    @Column(name = "event_preference", nullable = false)
    private String eventPreference;

    @NotNull
    @Column(name = "available_days", nullable = false)
    private String availableDays;

    @Column(name = "selection_factors")
    private String selectionFactors;

    @NotNull
    @Column(name = "created_at", nullable = false)
    private Instant createdAt;

    @Column(name = "last_updated_at")
    private Instant lastUpdatedAt;

    @JsonIgnoreProperties(
        value = { "accessibility", "preferences", "sessions", "searches", "memberships", "favorites", "admin", "teamAdmin" },
        allowSetters = true
    )
    @OneToOne(fetch = FetchType.LAZY, mappedBy = "preferences")
    private TeamProUser user;

    // jhipster-needle-entity-add-field - JHipster will add fields here

    public Long getId() {
        return this.id;
    }

    public UserPreferences id(Long id) {
        this.setId(id);
        return this;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getPreferredCategories() {
        return this.preferredCategories;
    }

    public UserPreferences preferredCategories(String preferredCategories) {
        this.setPreferredCategories(preferredCategories);
        return this;
    }

    public void setPreferredCategories(String preferredCategories) {
        this.preferredCategories = preferredCategories;
    }

    public String getEventPreference() {
        return this.eventPreference;
    }

    public UserPreferences eventPreference(String eventPreference) {
        this.setEventPreference(eventPreference);
        return this;
    }

    public void setEventPreference(String eventPreference) {
        this.eventPreference = eventPreference;
    }

    public String getAvailableDays() {
        return this.availableDays;
    }

    public UserPreferences availableDays(String availableDays) {
        this.setAvailableDays(availableDays);
        return this;
    }

    public void setAvailableDays(String availableDays) {
        this.availableDays = availableDays;
    }

    public String getSelectionFactors() {
        return this.selectionFactors;
    }

    public UserPreferences selectionFactors(String selectionFactors) {
        this.setSelectionFactors(selectionFactors);
        return this;
    }

    public void setSelectionFactors(String selectionFactors) {
        this.selectionFactors = selectionFactors;
    }

    public Instant getCreatedAt() {
        return this.createdAt;
    }

    public UserPreferences createdAt(Instant createdAt) {
        this.setCreatedAt(createdAt);
        return this;
    }

    public void setCreatedAt(Instant createdAt) {
        this.createdAt = createdAt;
    }

    public Instant getLastUpdatedAt() {
        return this.lastUpdatedAt;
    }

    public UserPreferences lastUpdatedAt(Instant lastUpdatedAt) {
        this.setLastUpdatedAt(lastUpdatedAt);
        return this;
    }

    public void setLastUpdatedAt(Instant lastUpdatedAt) {
        this.lastUpdatedAt = lastUpdatedAt;
    }

    public TeamProUser getUser() {
        return this.user;
    }

    public void setUser(TeamProUser teamProUser) {
        if (this.user != null) {
            this.user.setPreferences(null);
        }
        if (teamProUser != null) {
            teamProUser.setPreferences(this);
        }
        this.user = teamProUser;
    }

    public UserPreferences user(TeamProUser teamProUser) {
        this.setUser(teamProUser);
        return this;
    }

    // jhipster-needle-entity-add-getters-setters - JHipster will add getters and setters here

    @Override
    public boolean equals(Object o) {
        if (this == o) {
            return true;
        }
        if (!(o instanceof UserPreferences)) {
            return false;
        }
        return getId() != null && getId().equals(((UserPreferences) o).getId());
    }

    @Override
    public int hashCode() {
        // see https://vladmihalcea.com/how-to-implement-equals-and-hashcode-using-the-jpa-entity-identifier/
        return getClass().hashCode();
    }

    // prettier-ignore
    @Override
    public String toString() {
        return "UserPreferences{" +
            "id=" + getId() +
            ", preferredCategories='" + getPreferredCategories() + "'" +
            ", eventPreference='" + getEventPreference() + "'" +
            ", availableDays='" + getAvailableDays() + "'" +
            ", selectionFactors='" + getSelectionFactors() + "'" +
            ", createdAt='" + getCreatedAt() + "'" +
            ", lastUpdatedAt='" + getLastUpdatedAt() + "'" +
            "}";
    }
}
