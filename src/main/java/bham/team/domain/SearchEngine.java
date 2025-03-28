package bham.team.domain;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.io.Serializable;
import java.time.Instant;
import org.hibernate.annotations.Cache;
import org.hibernate.annotations.CacheConcurrencyStrategy;

/**
 * A SearchEngine.
 */
@Entity
@Table(name = "search_engine")
@Cache(usage = CacheConcurrencyStrategy.READ_WRITE)
@SuppressWarnings("common-java:DuplicatedBlocks")
public class SearchEngine implements Serializable {

    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "sequenceGenerator")
    @SequenceGenerator(name = "sequenceGenerator")
    @Column(name = "id")
    private Long id;

    @Lob
    @Column(name = "query", nullable = false)
    private String query;

    @NotNull
    @Column(name = "search_time", nullable = false)
    private Instant searchTime;

    @Lob
    @Column(name = "matched_society")
    private String matchedSociety;

    @Lob
    @Column(name = "matched_events")
    private String matchedEvents;

    @ManyToOne(fetch = FetchType.LAZY)
    @JsonIgnoreProperties(
        value = { "accessibility", "preferences", "sessions", "searches", "memberships", "favorites", "admin", "teamAdmin" },
        allowSetters = true
    )
    private TeamProUser user;

    // jhipster-needle-entity-add-field - JHipster will add fields here

    public Long getId() {
        return this.id;
    }

    public SearchEngine id(Long id) {
        this.setId(id);
        return this;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getQuery() {
        return this.query;
    }

    public SearchEngine query(String query) {
        this.setQuery(query);
        return this;
    }

    public void setQuery(String query) {
        this.query = query;
    }

    public Instant getSearchTime() {
        return this.searchTime;
    }

    public SearchEngine searchTime(Instant searchTime) {
        this.setSearchTime(searchTime);
        return this;
    }

    public void setSearchTime(Instant searchTime) {
        this.searchTime = searchTime;
    }

    public String getMatchedSociety() {
        return this.matchedSociety;
    }

    public SearchEngine matchedSociety(String matchedSociety) {
        this.setMatchedSociety(matchedSociety);
        return this;
    }

    public void setMatchedSociety(String matchedSociety) {
        this.matchedSociety = matchedSociety;
    }

    public String getMatchedEvents() {
        return this.matchedEvents;
    }

    public SearchEngine matchedEvents(String matchedEvents) {
        this.setMatchedEvents(matchedEvents);
        return this;
    }

    public void setMatchedEvents(String matchedEvents) {
        this.matchedEvents = matchedEvents;
    }

    public TeamProUser getUser() {
        return this.user;
    }

    public void setUser(TeamProUser teamProUser) {
        this.user = teamProUser;
    }

    public SearchEngine user(TeamProUser teamProUser) {
        this.setUser(teamProUser);
        return this;
    }

    // jhipster-needle-entity-add-getters-setters - JHipster will add getters and setters here

    @Override
    public boolean equals(Object o) {
        if (this == o) {
            return true;
        }
        if (!(o instanceof SearchEngine)) {
            return false;
        }
        return getId() != null && getId().equals(((SearchEngine) o).getId());
    }

    @Override
    public int hashCode() {
        // see https://vladmihalcea.com/how-to-implement-equals-and-hashcode-using-the-jpa-entity-identifier/
        return getClass().hashCode();
    }

    // prettier-ignore
    @Override
    public String toString() {
        return "SearchEngine{" +
            "id=" + getId() +
            ", query='" + getQuery() + "'" +
            ", searchTime='" + getSearchTime() + "'" +
            ", matchedSociety='" + getMatchedSociety() + "'" +
            ", matchedEvents='" + getMatchedEvents() + "'" +
            "}";
    }
}
