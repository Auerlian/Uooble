package bham.team.repository;

import bham.team.domain.SocialMediaProfile;
import org.springframework.data.jpa.repository.*;
import org.springframework.stereotype.Repository;

/**
 * Spring Data JPA repository for the SocialMediaProfile entity.
 */
@SuppressWarnings("unused")
@Repository
public interface SocialMediaProfileRepository extends JpaRepository<SocialMediaProfile, Long> {}
