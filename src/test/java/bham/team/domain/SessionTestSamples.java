package bham.team.domain;

import java.util.Random;
import java.util.UUID;
import java.util.concurrent.atomic.AtomicLong;

public class SessionTestSamples {

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + (2 * Integer.MAX_VALUE));

    public static Session getSessionSample1() {
        return new Session().id(1L).browser("browser1").ipAddress("ipAddress1").deviceType("deviceType1");
    }

    public static Session getSessionSample2() {
        return new Session().id(2L).browser("browser2").ipAddress("ipAddress2").deviceType("deviceType2");
    }

    public static Session getSessionRandomSampleGenerator() {
        return new Session()
            .id(longCount.incrementAndGet())
            .browser(UUID.randomUUID().toString())
            .ipAddress(UUID.randomUUID().toString())
            .deviceType(UUID.randomUUID().toString());
    }
}
