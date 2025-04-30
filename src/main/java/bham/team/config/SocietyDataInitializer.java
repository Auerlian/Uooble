package bham.team.config;

import bham.team.domain.Page;
import bham.team.domain.SocialMediaProfile;
import bham.team.domain.Society;
import bham.team.domain.Tag;
import bham.team.domain.enumeration.SocialMediaPlatform;
import bham.team.domain.enumeration.SocietyCategory;
import bham.team.repository.PageRepository;
import bham.team.repository.SocialMediaProfileRepository;
import bham.team.repository.SocietyRepository;
import bham.team.repository.TagRepository;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.io.File;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.Instant;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.DependsOn;
import org.springframework.core.annotation.Order;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Component;

@Component
@Order(2)
public class SocietyDataInitializer implements CommandLineRunner {

    private final SocietyRepository societyRepository;
    private final SocialMediaProfileRepository socialMediaProfileRepository;
    private final PageRepository pageRepository;
    private final TagRepository tagRepository;

    public SocietyDataInitializer(
        SocietyRepository societyRepository,
        SocialMediaProfileRepository socialMediaProfileRepository,
        PageRepository pageRepository,
        TagRepository tagRepository
    ) {
        this.societyRepository = societyRepository;
        this.socialMediaProfileRepository = socialMediaProfileRepository;
        this.pageRepository = pageRepository;
        this.tagRepository = tagRepository;
    }

    @Override
    public void run(String... args) throws Exception {
        File jsonFile = new ClassPathResource("import/societies.json").getFile();
        ObjectMapper mapper = new ObjectMapper();
        List<Map<String, Object>> societies = mapper.readValue(jsonFile, new TypeReference<>() {});

        int inserted = 0;
        int skipped = 0;

        for (Map<String, Object> soc : societies) {
            String title = (String) soc.get("title");
            if (societyRepository.existsByTitleIgnoreCase(title)) {
                skipped++;
                continue;
            }

            Society s = new Society();
            s.setTitle(title);
            s.setDescription((String) soc.get("description"));

            String email = (String) soc.get("email");
            if (email == null || email.isBlank()) {
                String slug = title.toLowerCase().replaceAll("[^a-z0-9]+", "_").replaceAll("^_|_$", "");
                email = slug + "@guild.bham.ac.uk";
                System.out.println("⚠️ Using title-based placeholder email for: " + title + " → " + email);
            }
            s.setEmail(email);

            s.setWebsite((String) soc.get("website"));
            s.setActive((Boolean) soc.getOrDefault("active", true));
            s.setRatingAverage(0.0f);
            s.setCategory(SocietyCategory.OTHER); // Default
            s.setKeywords(""); // Optional
            s.setSearchInfo(""); // Optional
            s.setTagline(null); // Optional
            s.setSocietyPicture(null); // Optional

            // Add tags to society
            List<String> tagLabels = (List<String>) soc.get("tags");
            if (tagLabels != null && !tagLabels.isEmpty()) {
                Set<Tag> tags = new HashSet<>(tagRepository.findByLabelIn(tagLabels));
                if (tags.size() != tagLabels.size()) {
                    Set<String> foundLabels = tags.stream().map(Tag::getLabel).collect(Collectors.toSet());
                    List<String> missingLabels = tagLabels
                        .stream()
                        .filter(label -> !foundLabels.contains(label))
                        .collect(Collectors.toList());
                    System.err.println("⚠️ Warning: Could not find tags for society '" + title + "': " + missingLabels);
                }
                s.setTags(tags);
            } else {
                s.setTags(new HashSet<>()); // Initialize with empty set if no tags specified
            }

            // Load logo from file
            String logoPath = (String) soc.get("logo");
            if (logoPath != null) {
                Path path = Paths.get(new ClassPathResource("import/" + logoPath).getURI());
                byte[] imageBytes = Files.readAllBytes(path);
                s.setLogo(imageBytes);
                s.setLogoContentType(Files.probeContentType(path)); // 👈 THIS sets "image/png" etc.
            }

            Society saved = societyRepository.save(s);
            inserted++;

            // Create and save the detail Page
            Page detailPage = new Page();
            detailPage.setTitle(saved.getTitle() + " Details");
            detailPage.setPageURL("/societies/" + saved.getId());
            detailPage.setSociety(saved);
            pageRepository.save(detailPage);

            // Save social media profiles
            List<Map<String, String>> profiles = (List<Map<String, String>>) soc.get("socialMediaProfiles");
            if (profiles != null) {
                for (Map<String, String> profile : profiles) {
                    String type = profile.get("type");
                    String url = profile.get("url");

                    if (type != null && url != null) {
                        SocialMediaProfile sm = new SocialMediaProfile();
                        sm.setType(SocialMediaPlatform.valueOf(type));
                        sm.setUrl(url);
                        sm.setSociety(saved);
                        socialMediaProfileRepository.save(sm);
                    }
                }
            }
        }

        System.out.println("✅ SocietyDataInitializer complete.");
        System.out.println("   ➕ Inserted: " + inserted);
        System.out.println("   ⏭️ Skipped (already exists): " + skipped);
    }
}
