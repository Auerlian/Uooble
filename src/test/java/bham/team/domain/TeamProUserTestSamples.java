package bham.team.domain;

import java.util.Random;
import java.util.UUID;
import java.util.concurrent.atomic.AtomicLong;

public class TeamProUserTestSamples {

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + (2 * Integer.MAX_VALUE));

    public static TeamProUser getTeamProUserSample1() {
        return new TeamProUser().id(1L).userID("userID1").username("username1").email("email1").password("password1");
    }

    public static TeamProUser getTeamProUserSample2() {
        return new TeamProUser().id(2L).userID("userID2").username("username2").email("email2").password("password2");
    }

    public static TeamProUser getTeamProUserRandomSampleGenerator() {
        return new TeamProUser()
            .id(longCount.incrementAndGet())
            .userID(UUID.randomUUID().toString())
            .username(UUID.randomUUID().toString())
            .email(UUID.randomUUID().toString())
            .password(UUID.randomUUID().toString());
    }
}
