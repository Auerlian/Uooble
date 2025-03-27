package bham.team.domain;

import java.util.Random;
import java.util.UUID;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.concurrent.atomic.AtomicLong;

public class TagTestSamples {

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + (2 * Integer.MAX_VALUE));
    private static final AtomicInteger intCount = new AtomicInteger(random.nextInt() + (2 * Short.MAX_VALUE));

    public static Tag getTagSample1() {
        return new Tag().id(1L).label("label1").question(1);
    }

    public static Tag getTagSample2() {
        return new Tag().id(2L).label("label2").question(2);
    }

    public static Tag getTagRandomSampleGenerator() {
        return new Tag().id(longCount.incrementAndGet()).label(UUID.randomUUID().toString()).question(intCount.incrementAndGet());
    }
}
