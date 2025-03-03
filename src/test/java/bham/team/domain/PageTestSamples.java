package bham.team.domain;

import java.util.Random;
import java.util.UUID;
import java.util.concurrent.atomic.AtomicLong;

public class PageTestSamples {

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + (2 * Integer.MAX_VALUE));

    public static Page getPageSample1() {
        return new Page().id(1L).pageURL("pageURL1").title("title1");
    }

    public static Page getPageSample2() {
        return new Page().id(2L).pageURL("pageURL2").title("title2");
    }

    public static Page getPageRandomSampleGenerator() {
        return new Page().id(longCount.incrementAndGet()).pageURL(UUID.randomUUID().toString()).title(UUID.randomUUID().toString());
    }
}
