package bham.team.domain;

import java.util.Random;
import java.util.concurrent.atomic.AtomicLong;

public class AccessibilityTestSamples {

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + (2 * Integer.MAX_VALUE));

    public static Accessibility getAccessibilitySample1() {
        return new Accessibility().id(1L);
    }

    public static Accessibility getAccessibilitySample2() {
        return new Accessibility().id(2L);
    }

    public static Accessibility getAccessibilityRandomSampleGenerator() {
        return new Accessibility().id(longCount.incrementAndGet());
    }
}
