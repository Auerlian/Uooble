package bham.team.domain;

import java.util.Random;
import java.util.UUID;
import java.util.concurrent.atomic.AtomicLong;

public class SocietyTestSamples {

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + (2 * Integer.MAX_VALUE));

    public static Society getSocietySample1() {
        return new Society().id(1L).title("title1").tagline("tagline1").email("email1").searchInfo("searchInfo1").website("website1");
    }

    public static Society getSocietySample2() {
        return new Society().id(2L).title("title2").tagline("tagline2").email("email2").searchInfo("searchInfo2").website("website2");
    }

    public static Society getSocietyRandomSampleGenerator() {
        return new Society()
            .id(longCount.incrementAndGet())
            .title(UUID.randomUUID().toString())
            .tagline(UUID.randomUUID().toString())
            .email(UUID.randomUUID().toString())
            .searchInfo(UUID.randomUUID().toString())
            .website(UUID.randomUUID().toString());
    }
}
