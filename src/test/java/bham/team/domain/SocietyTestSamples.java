package bham.team.domain;

import java.util.Random;
import java.util.UUID;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.concurrent.atomic.AtomicLong;

public class SocietyTestSamples {

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + (2 * Integer.MAX_VALUE));
    private static final AtomicInteger intCount = new AtomicInteger(random.nextInt() + (2 * Short.MAX_VALUE));

    public static Society getSocietySample1() {
        return new Society().id(1L).societyID(1).name("name1").description("description1");
    }

    public static Society getSocietySample2() {
        return new Society().id(2L).societyID(2).name("name2").description("description2");
    }

    public static Society getSocietyRandomSampleGenerator() {
        return new Society()
            .id(longCount.incrementAndGet())
            .societyID(intCount.incrementAndGet())
            .name(UUID.randomUUID().toString())
            .description(UUID.randomUUID().toString());
    }
}
