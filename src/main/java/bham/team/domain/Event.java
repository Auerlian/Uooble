package bham.team.domain;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.io.Serializable;
import java.math.BigDecimal;
import java.time.Instant;
import java.util.HashSet;
import java.util.Set;
import org.hibernate.annotations.Cache;
import org.hibernate.annotations.CacheConcurrencyStrategy;

/**
 * A Event.
 */
@Entity
@Table(name = "event")
@Cache(usage = CacheConcurrencyStrategy.READ_WRITE)
@SuppressWarnings("common-java:DuplicatedBlocks")
public class Event implements Serializable {

    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "sequenceGenerator")
    @SequenceGenerator(name = "sequenceGenerator")
    @Column(name = "id")
    private Long id;

    @NotNull
    @Column(name = "event_id", nullable = false, unique = true)
    private Integer eventID;

    @NotNull
    @Column(name = "title", nullable = false)
    private String title;

    @Column(name = "description")
    private String description;

    @NotNull
    @Column(name = "location", nullable = false)
    private String location;

    @NotNull
    @Column(name = "date", nullable = false)
    private Instant date;

    @NotNull
    @Column(name = "duration", nullable = false)
    private Integer duration;

    @Column(name = "ticket_price", precision = 21, scale = 2)
    private BigDecimal ticketPrice;

    @Lob
    @Column(name = "event_poster")
    private byte[] eventPoster;

    @Column(name = "event_poster_content_type")
    private String eventPosterContentType;

    @NotNull
    @Column(name = "created_at", nullable = false)
    private Instant createdAt;

    @Column(name = "last_updated_at")
    private Instant lastUpdatedAt;

    @ManyToMany(fetch = FetchType.LAZY)
    @JoinTable(name = "rel_event__tags", joinColumns = @JoinColumn(name = "event_id"), inverseJoinColumns = @JoinColumn(name = "tags_id"))
    @Cache(usage = CacheConcurrencyStrategy.READ_WRITE)
    @JsonIgnoreProperties(value = { "userPreferences", "events" }, allowSetters = true)
    private Set<Tag> tags = new HashSet<>();

    @ManyToOne(fetch = FetchType.LAZY)
    @JsonIgnoreProperties(value = { "events" }, allowSetters = true)
    private Society society;

    @ManyToMany(fetch = FetchType.LAZY, mappedBy = "events")
    @Cache(usage = CacheConcurrencyStrategy.READ_WRITE)
    @JsonIgnoreProperties(value = { "tags", "events" }, allowSetters = true)
    private Set<UserPreferences> users = new HashSet<>();

    // jhipster-needle-entity-add-field - JHipster will add fields here

    public Long getId() {
        return this.id;
    }

    public Event id(Long id) {
        this.setId(id);
        return this;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Integer getEventID() {
        return this.eventID;
    }

    public Event eventID(Integer eventID) {
        this.setEventID(eventID);
        return this;
    }

    public void setEventID(Integer eventID) {
        this.eventID = eventID;
    }

    public String getTitle() {
        return this.title;
    }

    public Event title(String title) {
        this.setTitle(title);
        return this;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return this.description;
    }

    public Event description(String description) {
        this.setDescription(description);
        return this;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getLocation() {
        return this.location;
    }

    public Event location(String location) {
        this.setLocation(location);
        return this;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public Instant getDate() {
        return this.date;
    }

    public Event date(Instant date) {
        this.setDate(date);
        return this;
    }

    public void setDate(Instant date) {
        this.date = date;
    }

    public Integer getDuration() {
        return this.duration;
    }

    public Event duration(Integer duration) {
        this.setDuration(duration);
        return this;
    }

    public void setDuration(Integer duration) {
        this.duration = duration;
    }

    public BigDecimal getTicketPrice() {
        return this.ticketPrice;
    }

    public Event ticketPrice(BigDecimal ticketPrice) {
        this.setTicketPrice(ticketPrice);
        return this;
    }

    public void setTicketPrice(BigDecimal ticketPrice) {
        this.ticketPrice = ticketPrice;
    }

    public byte[] getEventPoster() {
        return this.eventPoster;
    }

    public Event eventPoster(byte[] eventPoster) {
        this.setEventPoster(eventPoster);
        return this;
    }

    public void setEventPoster(byte[] eventPoster) {
        this.eventPoster = eventPoster;
    }

    public String getEventPosterContentType() {
        return this.eventPosterContentType;
    }

    public Event eventPosterContentType(String eventPosterContentType) {
        this.eventPosterContentType = eventPosterContentType;
        return this;
    }

    public void setEventPosterContentType(String eventPosterContentType) {
        this.eventPosterContentType = eventPosterContentType;
    }

    public Instant getCreatedAt() {
        return this.createdAt;
    }

    public Event createdAt(Instant createdAt) {
        this.setCreatedAt(createdAt);
        return this;
    }

    public void setCreatedAt(Instant createdAt) {
        this.createdAt = createdAt;
    }

    public Instant getLastUpdatedAt() {
        return this.lastUpdatedAt;
    }

    public Event lastUpdatedAt(Instant lastUpdatedAt) {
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

    public Event tags(Set<Tag> tags) {
        this.setTags(tags);
        return this;
    }

    public Event addTags(Tag tag) {
        this.tags.add(tag);
        return this;
    }

    public Event removeTags(Tag tag) {
        this.tags.remove(tag);
        return this;
    }

    public Society getSociety() {
        return this.society;
    }

    public void setSociety(Society society) {
        this.society = society;
    }

    public Event society(Society society) {
        this.setSociety(society);
        return this;
    }

    public Set<UserPreferences> getUsers() {
        return this.users;
    }

    public void setUsers(Set<UserPreferences> userPreferences) {
        if (this.users != null) {
            this.users.forEach(i -> i.removeEvents(this));
        }
        if (userPreferences != null) {
            userPreferences.forEach(i -> i.addEvents(this));
        }
        this.users = userPreferences;
    }

    public Event users(Set<UserPreferences> userPreferences) {
        this.setUsers(userPreferences);
        return this;
    }

    public Event addUsers(UserPreferences userPreferences) {
        this.users.add(userPreferences);
        userPreferences.getEvents().add(this);
        return this;
    }

    public Event removeUsers(UserPreferences userPreferences) {
        this.users.remove(userPreferences);
        userPreferences.getEvents().remove(this);
        return this;
    }

    // jhipster-needle-entity-add-getters-setters - JHipster will add getters and setters here

    @Override
    public boolean equals(Object o) {
        if (this == o) {
            return true;
        }
        if (!(o instanceof Event)) {
            return false;
        }
        return getId() != null && getId().equals(((Event) o).getId());
    }

    @Override
    public int hashCode() {
        // see https://vladmihalcea.com/how-to-implement-equals-and-hashcode-using-the-jpa-entity-identifier/
        return getClass().hashCode();
    }

    // prettier-ignore
    @Override
    public String toString() {
        return "Event{" +
            "id=" + getId() +
            ", eventID=" + getEventID() +
            ", title='" + getTitle() + "'" +
            ", description='" + getDescription() + "'" +
            ", location='" + getLocation() + "'" +
            ", date='" + getDate() + "'" +
            ", duration=" + getDuration() +
            ", ticketPrice=" + getTicketPrice() +
            ", eventPoster='" + getEventPoster() + "'" +
            ", eventPosterContentType='" + getEventPosterContentType() + "'" +
            ", createdAt='" + getCreatedAt() + "'" +
            ", lastUpdatedAt='" + getLastUpdatedAt() + "'" +
            "}";
    }
}
