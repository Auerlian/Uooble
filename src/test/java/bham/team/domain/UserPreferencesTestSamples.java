package bham.team.domain;

import java.util.Random;
import java.util.UUID;
import java.util.concurrent.atomic.AtomicLong;

public class UserPreferencesTestSamples {

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + (2 * Integer.MAX_VALUE));

    public static UserPreferences getUserPreferencesSample1() {
        return new UserPreferences()
            .id(1L)
            .userId(1L)
            .preferredCategories("preferredCategories1")
            .eventPreference("eventPreference1")
            .availableDays("availableDays1")
            .selectionFactors("selectionFactors1");
    }

    public static UserPreferences getUserPreferencesSample2() {
        return new UserPreferences()
            .id(2L)
            .userId(2L)
            .preferredCategories("preferredCategories2")
            .eventPreference("eventPreference2")
            .availableDays("availableDays2")
            .selectionFactors("selectionFactors2");
    }

    public static UserPreferences getUserPreferencesRandomSampleGenerator() {
        return new UserPreferences()
            .id(longCount.incrementAndGet())
            .userId(longCount.incrementAndGet())
            .preferredCategories(UUID.randomUUID().toString())
            .eventPreference(UUID.randomUUID().toString())
            .availableDays(UUID.randomUUID().toString())
            .selectionFactors(UUID.randomUUID().toString());
    }
}
