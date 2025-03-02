package bham.team.service.dto;

import java.io.Serializable;
import java.util.Objects;

/**
 * A DTO for the {@link bham.team.domain.Analytics} entity.
 */
@SuppressWarnings("common-java:DuplicatedBlocks")
public class AnalyticsDTO implements Serializable {

    private Long id;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) {
            return true;
        }
        if (!(o instanceof AnalyticsDTO)) {
            return false;
        }

        AnalyticsDTO analyticsDTO = (AnalyticsDTO) o;
        if (this.id == null) {
            return false;
        }
        return Objects.equals(this.id, analyticsDTO.id);
    }

    @Override
    public int hashCode() {
        return Objects.hash(this.id);
    }

    // prettier-ignore
    @Override
    public String toString() {
        return "AnalyticsDTO{" +
            "id=" + getId() +
            "}";
    }
}
