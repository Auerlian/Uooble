package bham.team.domain;

import bham.team.domain.enumeration.UserSocietyAuthorityType;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.io.Serializable;
import java.time.Instant;
import org.hibernate.annotations.Cache;
import org.hibernate.annotations.CacheConcurrencyStrategy;

/**
 * A SocietyMembership.
 */
@Entity
@Table(name = "society_membership")
@Cache(usage = CacheConcurrencyStrategy.READ_WRITE)
@SuppressWarnings("common-java:DuplicatedBlocks")
public class SocietyMembership implements Serializable {

    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "sequenceGenerator")
    @SequenceGenerator(name = "sequenceGenerator")
    @Column(name = "id")
    private Long id;

    @Column(name = "joining_time")
    private Instant joiningTime;

    @Column(name = "membership")
    private Boolean membership;

    @NotNull
    @Enumerated(EnumType.STRING)
    @Column(name = "societyrank", nullable = false)
    private UserSocietyAuthorityType societyrank;

    @ManyToOne(fetch = FetchType.LAZY)
    @JsonIgnoreProperties(
        value = { "socialMediaProfiles", "feedbacks", "events", "pages", "memberships", "tags", "favoritebyusers" },
        allowSetters = true
    )
    private Society society;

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

    public SocietyMembership id(Long id) {
        this.setId(id);
        return this;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Instant getJoiningTime() {
        return this.joiningTime;
    }

    public SocietyMembership joiningTime(Instant joiningTime) {
        this.setJoiningTime(joiningTime);
        return this;
    }

    public void setJoiningTime(Instant joiningTime) {
        this.joiningTime = joiningTime;
    }

    public Boolean getMembership() {
        return this.membership;
    }

    public SocietyMembership membership(Boolean membership) {
        this.setMembership(membership);
        return this;
    }

    public void setMembership(Boolean membership) {
        this.membership = membership;
    }

    public UserSocietyAuthorityType getSocietyrank() {
        return this.societyrank;
    }

    public SocietyMembership societyrank(UserSocietyAuthorityType societyrank) {
        this.setSocietyrank(societyrank);
        return this;
    }

    public void setSocietyrank(UserSocietyAuthorityType societyrank) {
        this.societyrank = societyrank;
    }

    public Society getSociety() {
        return this.society;
    }

    public void setSociety(Society society) {
        this.society = society;
    }

    public SocietyMembership society(Society society) {
        this.setSociety(society);
        return this;
    }

    public TeamProUser getUser() {
        return this.user;
    }

    public void setUser(TeamProUser teamProUser) {
        this.user = teamProUser;
    }

    public SocietyMembership user(TeamProUser teamProUser) {
        this.setUser(teamProUser);
        return this;
    }

    // jhipster-needle-entity-add-getters-setters - JHipster will add getters and setters here

    @Override
    public boolean equals(Object o) {
        if (this == o) {
            return true;
        }
        if (!(o instanceof SocietyMembership)) {
            return false;
        }
        return getId() != null && getId().equals(((SocietyMembership) o).getId());
    }

    @Override
    public int hashCode() {
        // see https://vladmihalcea.com/how-to-implement-equals-and-hashcode-using-the-jpa-entity-identifier/
        return getClass().hashCode();
    }

    // prettier-ignore
    @Override
    public String toString() {
        return "SocietyMembership{" +
            "id=" + getId() +
            ", joiningTime='" + getJoiningTime() + "'" +
            ", membership='" + getMembership() + "'" +
            ", societyrank='" + getSocietyrank() + "'" +
            "}";
    }
}
