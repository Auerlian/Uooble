package bham.team.domain;

import java.util.Random;
import java.util.concurrent.atomic.AtomicLong;

public class SocietyMembershipTestSamples {

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + (2 * Integer.MAX_VALUE));

    public static SocietyMembership getSocietyMembershipSample1() {
        return new SocietyMembership().id(1L);
    }

    public static SocietyMembership getSocietyMembershipSample2() {
        return new SocietyMembership().id(2L);
    }

    public static SocietyMembership getSocietyMembershipRandomSampleGenerator() {
        return new SocietyMembership().id(longCount.incrementAndGet());
    }
}
