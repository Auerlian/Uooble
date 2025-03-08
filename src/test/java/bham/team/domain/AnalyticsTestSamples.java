package bham.team.domain;

import java.util.Random;
import java.util.concurrent.atomic.AtomicLong;

public class AnalyticsTestSamples {

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + (2 * Integer.MAX_VALUE));

    public static Analytics getAnalyticsSample1() {
        return new Analytics().id(1L);
    }

    public static Analytics getAnalyticsSample2() {
        return new Analytics().id(2L);
    }

    public static Analytics getAnalyticsRandomSampleGenerator() {
        return new Analytics().id(longCount.incrementAndGet());
    }
}
