package bham.team.config;

import bham.team.domain.Tag;
import bham.team.repository.TagRepository;
import java.time.Instant;
import java.util.List;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.DependsOn;
import org.springframework.core.annotation.Order;
import org.springframework.data.util.Pair;
import org.springframework.stereotype.Component;

@Component
@Order(1)
@DependsOn("liquibase")
public class TagDataInitializer implements CommandLineRunner {

    private final TagRepository tagRepository;

    public TagDataInitializer(TagRepository tagRepository) {
        this.tagRepository = tagRepository;
    }

    @Override
    public void run(String... args) {
        seedTags();
    }

    private void seedTags() {
        // Each entry is a Pair of (label, questionNumber)
        List<Pair<String, Integer>> defaultTags = List.of(
            Pair.of("Sports", 0),
            Pair.of("Entertainment", 0),
            Pair.of("Technology", 0),
            Pair.of("Academia", 0),
            Pair.of("Arts", 0),
            Pair.of("International", 0),
            Pair.of("Club Nights", 1),
            Pair.of("Housing", 1),
            Pair.of("International", 1),
            Pair.of("Social/Mixer", 1),
            Pair.of("Campaigns", 1),
            Pair.of("Group Events", 1),
            Pair.of("Social Work", 2),
            Pair.of("Sport", 2),
            Pair.of("Club Nights", 2),
            Pair.of("Technology", 2),
            Pair.of("Art", 2),
            Pair.of("Music", 2),
            Pair.of("Academic", 2),
            Pair.of("Gaming", 2),
            Pair.of("Online", 3),
            Pair.of("Offline", 3),
            Pair.of("Monday", 4),
            Pair.of("Tuesday", 4),
            Pair.of("Wednesday", 4),
            Pair.of("Thursday", 4),
            Pair.of("Friday", 4),
            Pair.of("Saturday", 4),
            Pair.of("Sunday", 4),
            Pair.of("Activities", 5),
            Pair.of("Society Size", 5),
            Pair.of("Atmosphere", 5)
        );

        for (Pair<String, Integer> entry : defaultTags) {
            String label = entry.getFirst();
            Integer question = entry.getSecond();

            if (!tagRepository.existsByLabelIgnoreCase(label)) {
                Tag tag = new Tag();
                tag.setLabel(label);
                tag.setQuestion(question);
                tag.setCreatedAt(Instant.now());
                tagRepository.save(tag);
            }
        }
    }
}
