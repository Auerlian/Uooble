package bham.team.domain;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.io.Serializable;
import java.time.Instant;
import java.util.HashSet;
import java.util.Set;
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
    @Column(name = "user_id", nullable = false)
    private Long userId;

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

    @ManyToMany(fetch = FetchType.LAZY)
    @JoinTable(
        name = "rel_user_preferences__tags",
        joinColumns = @JoinColumn(name = "user_preferences_id"),
        inverseJoinColumns = @JoinColumn(name = "tags_id")
    )
    @Cache(usage = CacheConcurrencyStrategy.READ_WRITE)
    @JsonIgnoreProperties(value = { "userPreferences", "events" }, allowSetters = true)
    private Set<Tag> tags = new HashSet<>();

    @ManyToMany(fetch = FetchType.LAZY)
    @JoinTable(
        name = "rel_user_preferences__events",
        joinColumns = @JoinColumn(name = "user_preferences_id"),
        inverseJoinColumns = @JoinColumn(name = "events_id")
    )
    @Cache(usage = CacheConcurrencyStrategy.READ_WRITE)
    @JsonIgnoreProperties(value = { "tags", "society", "users" }, allowSetters = true)
    private Set<Event> events = new HashSet<>();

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

    public Long getUserId() {
        return this.userId;
    }

    public UserPreferences userId(Long userId) {
        this.setUserId(userId);
        return this;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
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

    public Set<Tag> getTags() {
        return this.tags;
    }

    public void setTags(Set<Tag> tags) {
        this.tags = tags;
    }

    public UserPreferences tags(Set<Tag> tags) {
        this.setTags(tags);
        return this;
    }

    public UserPreferences addTags(Tag tag) {
        this.tags.add(tag);
        return this;
    }

    public UserPreferences removeTags(Tag tag) {
        this.tags.remove(tag);
        return this;
    }

    public Set<Event> getEvents() {
        return this.events;
    }

    public void setEvents(Set<Event> events) {
        this.events = events;
    }

    public UserPreferences events(Set<Event> events) {
        this.setEvents(events);
        return this;
    }

    public UserPreferences addEvents(Event event) {
        this.events.add(event);
        return this;
    }

    public UserPreferences removeEvents(Event event) {
        this.events.remove(event);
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
            ", userId=" + getUserId() +
            ", preferredCategories='" + getPreferredCategories() + "'" +
            ", eventPreference='" + getEventPreference() + "'" +
            ", availableDays='" + getAvailableDays() + "'" +
            ", selectionFactors='" + getSelectionFactors() + "'" +
            ", createdAt='" + getCreatedAt() + "'" +
            ", lastUpdatedAt='" + getLastUpdatedAt() + "'" +
            "}";
    }
}
