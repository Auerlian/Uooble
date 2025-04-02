package bham.team.domain;

import bham.team.domain.enumeration.UserAuthorityType;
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
 * A TeamProUser.
 */
@Entity
@Table(name = "team_pro_user")
@Cache(usage = CacheConcurrencyStrategy.READ_WRITE)
@SuppressWarnings("common-java:DuplicatedBlocks")
public class TeamProUser implements Serializable {

    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "sequenceGenerator")
    @SequenceGenerator(name = "sequenceGenerator")
    @Column(name = "id")
    private Long id;

    @NotNull
    @Column(name = "user_id", nullable = false)
    private String userID;

    @NotNull
    @Column(name = "username", nullable = false, unique = true)
    private String username;

    @NotNull
    @Column(name = "email", nullable = false, unique = true)
    private String email;

    @NotNull
    @Column(name = "password", nullable = false)
    private String password;

    @Lob
    @Column(name = "avatar")
    private byte[] avatar;

    @Column(name = "avatar_content_type")
    private String avatarContentType;

    @Column(name = "creationtime")
    private Instant creationtime;

    @NotNull
    @Column(name = "activated", nullable = false)
    private Boolean activated;

    @NotNull
    @Enumerated(EnumType.STRING)
    @Column(name = "authority", nullable = false)
    private UserAuthorityType authority;

    @JsonIgnoreProperties(value = { "user" }, allowSetters = true)
    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(unique = true)
    private Accessibility accessibility;

    @JsonIgnoreProperties(value = { "user" }, allowSetters = true)
    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(unique = true)
    private UserPreferences preferences;

    @OneToMany(fetch = FetchType.LAZY, mappedBy = "user")
    @Cache(usage = CacheConcurrencyStrategy.READ_WRITE)
    @JsonIgnoreProperties(value = { "page", "user" }, allowSetters = true)
    private Set<Session> sessions = new HashSet<>();

    @OneToMany(fetch = FetchType.LAZY, mappedBy = "user")
    @Cache(usage = CacheConcurrencyStrategy.READ_WRITE)
    @JsonIgnoreProperties(value = { "user" }, allowSetters = true)
    private Set<SearchEngine> searches = new HashSet<>();

    @OneToMany(fetch = FetchType.LAZY, mappedBy = "user")
    @Cache(usage = CacheConcurrencyStrategy.READ_WRITE)
    @JsonIgnoreProperties(value = { "society", "user" }, allowSetters = true)
    private Set<SocietyMembership> memberships = new HashSet<>();

    @ManyToMany(fetch = FetchType.LAZY)
    @JoinTable(
        name = "rel_team_pro_user__favorite",
        joinColumns = @JoinColumn(name = "team_pro_user_id"),
        inverseJoinColumns = @JoinColumn(name = "favorite_id")
    )
    @Cache(usage = CacheConcurrencyStrategy.READ_WRITE)
    @JsonIgnoreProperties(
        value = { "socialMediaProfiles", "feedbacks", "events", "pages", "memberships", "tags", "favoritebyusers" },
        allowSetters = true
    )
    private Set<Society> favorites = new HashSet<>();

    @JsonIgnoreProperties(value = { "teamProUser" }, allowSetters = true)
    @OneToOne(fetch = FetchType.LAZY, mappedBy = "teamProUser")
    private Admin admin;

    @JsonIgnoreProperties(value = { "teamProUser" }, allowSetters = true)
    @OneToOne(fetch = FetchType.LAZY, mappedBy = "teamProUser")
    private TeamAdmin teamAdmin;

    @OneToOne
    @JoinColumn(name = "sysuser_id", unique = true, nullable = false)
    @NotNull
    private User sysuser;

    public User getSysuser() {
        return this.sysuser;
    }

    public void setSysuser(User sysuser) {
        this.sysuser = sysuser;
    }

    public TeamProUser sysuser(User sysuser) {
        this.setSysuser(sysuser);
        return this;
    }

    // jhipster-needle-entity-add-field - JHipster will add fields here

    public Long getId() {
        return this.id;
    }

    public TeamProUser id(Long id) {
        this.setId(id);
        return this;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getUserID() {
        return this.userID;
    }

    public TeamProUser userID(String userID) {
        this.setUserID(userID);
        return this;
    }

    public void setUserID(String userID) {
        this.userID = userID;
    }

    public String getUsername() {
        return this.username;
    }

    public TeamProUser username(String username) {
        this.setUsername(username);
        return this;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getEmail() {
        return this.email;
    }

    public TeamProUser email(String email) {
        this.setEmail(email);
        return this;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPassword() {
        return this.password;
    }

    public TeamProUser password(String password) {
        this.setPassword(password);
        return this;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public byte[] getAvatar() {
        return this.avatar;
    }

    public TeamProUser avatar(byte[] avatar) {
        this.setAvatar(avatar);
        return this;
    }

    public void setAvatar(byte[] avatar) {
        this.avatar = avatar;
    }

    public String getAvatarContentType() {
        return this.avatarContentType;
    }

    public TeamProUser avatarContentType(String avatarContentType) {
        this.avatarContentType = avatarContentType;
        return this;
    }

    public void setAvatarContentType(String avatarContentType) {
        this.avatarContentType = avatarContentType;
    }

    public Instant getCreationtime() {
        return this.creationtime;
    }

    public TeamProUser creationtime(Instant creationtime) {
        this.setCreationtime(creationtime);
        return this;
    }

    public void setCreationtime(Instant creationtime) {
        this.creationtime = creationtime;
    }

    public Boolean getActivated() {
        return this.activated;
    }

    public TeamProUser activated(Boolean activated) {
        this.setActivated(activated);
        return this;
    }

    public void setActivated(Boolean activated) {
        this.activated = activated;
    }

    public UserAuthorityType getAuthority() {
        return this.authority;
    }

    public TeamProUser authority(UserAuthorityType authority) {
        this.setAuthority(authority);
        return this;
    }

    public void setAuthority(UserAuthorityType authority) {
        this.authority = authority;
    }

    public Accessibility getAccessibility() {
        return this.accessibility;
    }

    public void setAccessibility(Accessibility accessibility) {
        this.accessibility = accessibility;
    }

    public TeamProUser accessibility(Accessibility accessibility) {
        this.setAccessibility(accessibility);
        return this;
    }

    public UserPreferences getPreferences() {
        return this.preferences;
    }

    public void setPreferences(UserPreferences userPreferences) {
        this.preferences = userPreferences;
    }

    public TeamProUser preferences(UserPreferences userPreferences) {
        this.setPreferences(userPreferences);
        return this;
    }

    public Set<Session> getSessions() {
        return this.sessions;
    }

    public void setSessions(Set<Session> sessions) {
        if (this.sessions != null) {
            this.sessions.forEach(i -> i.setUser(null));
        }
        if (sessions != null) {
            sessions.forEach(i -> i.setUser(this));
        }
        this.sessions = sessions;
    }

    public TeamProUser sessions(Set<Session> sessions) {
        this.setSessions(sessions);
        return this;
    }

    public TeamProUser addSessions(Session session) {
        this.sessions.add(session);
        session.setUser(this);
        return this;
    }

    public TeamProUser removeSessions(Session session) {
        this.sessions.remove(session);
        session.setUser(null);
        return this;
    }

    public Set<SearchEngine> getSearches() {
        return this.searches;
    }

    public void setSearches(Set<SearchEngine> searchEngines) {
        if (this.searches != null) {
            this.searches.forEach(i -> i.setUser(null));
        }
        if (searchEngines != null) {
            searchEngines.forEach(i -> i.setUser(this));
        }
        this.searches = searchEngines;
    }

    public TeamProUser searches(Set<SearchEngine> searchEngines) {
        this.setSearches(searchEngines);
        return this;
    }

    public TeamProUser addSearches(SearchEngine searchEngine) {
        this.searches.add(searchEngine);
        searchEngine.setUser(this);
        return this;
    }

    public TeamProUser removeSearches(SearchEngine searchEngine) {
        this.searches.remove(searchEngine);
        searchEngine.setUser(null);
        return this;
    }

    public Set<SocietyMembership> getMemberships() {
        return this.memberships;
    }

    public void setMemberships(Set<SocietyMembership> societyMemberships) {
        if (this.memberships != null) {
            this.memberships.forEach(i -> i.setUser(null));
        }
        if (societyMemberships != null) {
            societyMemberships.forEach(i -> i.setUser(this));
        }
        this.memberships = societyMemberships;
    }

    public TeamProUser memberships(Set<SocietyMembership> societyMemberships) {
        this.setMemberships(societyMemberships);
        return this;
    }

    public TeamProUser addMemberships(SocietyMembership societyMembership) {
        this.memberships.add(societyMembership);
        societyMembership.setUser(this);
        return this;
    }

    public TeamProUser removeMemberships(SocietyMembership societyMembership) {
        this.memberships.remove(societyMembership);
        societyMembership.setUser(null);
        return this;
    }

    public Set<Society> getFavorites() {
        return this.favorites;
    }

    public void setFavorites(Set<Society> societies) {
        this.favorites = societies;
    }

    public TeamProUser favorites(Set<Society> societies) {
        this.setFavorites(societies);
        return this;
    }

    public TeamProUser addFavorite(Society society) {
        this.favorites.add(society);
        return this;
    }

    public TeamProUser removeFavorite(Society society) {
        this.favorites.remove(society);
        return this;
    }

    public Admin getAdmin() {
        return this.admin;
    }

    public void setAdmin(Admin admin) {
        if (this.admin != null) {
            this.admin.setTeamProUser(null);
        }
        if (admin != null) {
            admin.setTeamProUser(this);
        }
        this.admin = admin;
    }

    public TeamProUser admin(Admin admin) {
        this.setAdmin(admin);
        return this;
    }

    public TeamAdmin getTeamAdmin() {
        return this.teamAdmin;
    }

    public void setTeamAdmin(TeamAdmin teamAdmin) {
        if (this.teamAdmin != null) {
            this.teamAdmin.setTeamProUser(null);
        }
        if (teamAdmin != null) {
            teamAdmin.setTeamProUser(this);
        }
        this.teamAdmin = teamAdmin;
    }

    public TeamProUser teamAdmin(TeamAdmin teamAdmin) {
        this.setTeamAdmin(teamAdmin);
        return this;
    }

    // jhipster-needle-entity-add-getters-setters - JHipster will add getters and setters here

    @Override
    public boolean equals(Object o) {
        if (this == o) {
            return true;
        }
        if (!(o instanceof TeamProUser)) {
            return false;
        }
        return getId() != null && getId().equals(((TeamProUser) o).getId());
    }

    @Override
    public int hashCode() {
        // see https://vladmihalcea.com/how-to-implement-equals-and-hashcode-using-the-jpa-entity-identifier/
        return getClass().hashCode();
    }

    // prettier-ignore
    @Override
    public String toString() {
        return "TeamProUser{" +
            "id=" + getId() +
            ", userID='" + getUserID() + "'" +
            ", username='" + getUsername() + "'" +
            ", email='" + getEmail() + "'" +
            ", password='" + getPassword() + "'" +
            ", avatar='" + getAvatar() + "'" +
            ", avatarContentType='" + getAvatarContentType() + "'" +
            ", creationtime='" + getCreationtime() + "'" +
            ", activated='" + getActivated() + "'" +
            ", authority='" + getAuthority() + "'" +
            "}";
    }
}
