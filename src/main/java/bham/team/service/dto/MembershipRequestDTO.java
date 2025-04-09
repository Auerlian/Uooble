package bham.team.service.dto;

import java.io.Serializable;
import java.util.Objects;

/**
 * A DTO for toggling or querying society membership status.
 */
@SuppressWarnings("common-java:DuplicatedBlocks")
public class MembershipRequestDTO implements Serializable {

    private Long societyId;

    public Long getSocietyId() {
        return societyId;
    }

    public void setSocietyId(Long societyId) {
        this.societyId = societyId;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof MembershipRequestDTO)) return false;
        MembershipRequestDTO that = (MembershipRequestDTO) o;
        return Objects.equals(societyId, that.societyId);
    }

    @Override
    public int hashCode() {
        return Objects.hash(societyId);
    }

    @Override
    public String toString() {
        return "MembershipRequestDTO{" + "societyId=" + societyId + '}';
    }
}
