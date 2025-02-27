package bham.team.domain;

import java.util.Random;
import java.util.UUID;
import java.util.concurrent.atomic.AtomicLong;

public class SocialMediaProfileTestSamples {

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + (2 * Integer.MAX_VALUE));

    public static SocialMediaProfile getSocialMediaProfileSample1() {
        return new SocialMediaProfile().id(1L).url("url1");
    }

    public static SocialMediaProfile getSocialMediaProfileSample2() {
        return new SocialMediaProfile().id(2L).url("url2");
    }

    public static SocialMediaProfile getSocialMediaProfileRandomSampleGenerator() {
        return new SocialMediaProfile().id(longCount.incrementAndGet()).url(UUID.randomUUID().toString());
    }
}
