package bham.team.domain;

import java.util.Random;
import java.util.UUID;
import java.util.concurrent.atomic.AtomicLong;

public class TeamAdminTestSamples {

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + (2 * Integer.MAX_VALUE));

    public static TeamAdmin getTeamAdminSample1() {
        return new TeamAdmin().id(1L).adminID(1L).adminName("adminName1").email("email1");
    }

    public static TeamAdmin getTeamAdminSample2() {
        return new TeamAdmin().id(2L).adminID(2L).adminName("adminName2").email("email2");
    }

    public static TeamAdmin getTeamAdminRandomSampleGenerator() {
        return new TeamAdmin()
            .id(longCount.incrementAndGet())
            .adminID(longCount.incrementAndGet())
            .adminName(UUID.randomUUID().toString())
            .email(UUID.randomUUID().toString());
    }
}
