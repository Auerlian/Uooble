package bham.team.domain;

import java.util.Random;
import java.util.concurrent.atomic.AtomicLong;

public class SearchEngineTestSamples {

    private static final Random random = new Random();
    private static final AtomicLong longCount = new AtomicLong(random.nextInt() + (2 * Integer.MAX_VALUE));

    public static SearchEngine getSearchEngineSample1() {
        return new SearchEngine().id(1L);
    }

    public static SearchEngine getSearchEngineSample2() {
        return new SearchEngine().id(2L);
    }

    public static SearchEngine getSearchEngineRandomSampleGenerator() {
        return new SearchEngine().id(longCount.incrementAndGet());
    }
}
