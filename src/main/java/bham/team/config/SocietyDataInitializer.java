package bham.team.config;

import bham.team.domain.Event;
import bham.team.domain.Page;
import bham.team.domain.SocialMediaProfile;
import bham.team.domain.Society;
import bham.team.domain.SocietyFeedback;
import bham.team.domain.Tag;
import bham.team.domain.enumeration.SocialMediaPlatform;
import bham.team.domain.enumeration.SocietyCategory;
import bham.team.repository.EventRepository;
import bham.team.repository.PageRepository;
import bham.team.repository.SocialMediaProfileRepository;
import bham.team.repository.SocietyFeedbackRepository;
import bham.team.repository.SocietyRepository;
import bham.team.repository.TagRepository;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.io.File;
import java.math.BigDecimal;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.Instant;
import java.time.format.DateTimeParseException;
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
    private final EventRepository eventRepository;
    private final SocietyFeedbackRepository societyFeedbackRepository;

    public SocietyDataInitializer(
        SocietyRepository societyRepository,
        SocialMediaProfileRepository socialMediaProfileRepository,
        PageRepository pageRepository,
        TagRepository tagRepository,
        EventRepository eventRepository,
        SocietyFeedbackRepository societyFeedbackRepository
    ) {
        this.societyRepository = societyRepository;
        this.socialMediaProfileRepository = socialMediaProfileRepository;
        this.pageRepository = pageRepository;
        this.tagRepository = tagRepository;
        this.eventRepository = eventRepository;
        this.societyFeedbackRepository = societyFeedbackRepository;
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
            s.setKeywords(""); // Optional
            s.setSearchInfo(""); // Optional
            s.setTagline(null); // Optional

            // Process category
            String categoryStr = (String) soc.get("category");
            if (categoryStr != null && !categoryStr.isBlank()) {
                try {
                    s.setCategory(SocietyCategory.valueOf(categoryStr.toUpperCase()));
                } catch (IllegalArgumentException e) {
                    System.err.println("⚠️ Invalid category '" + categoryStr + "' for society '" + title + "'. Using OTHER.");
                    s.setCategory(SocietyCategory.OTHER);
                }
            } else {
                System.out.println("ℹ️ No category specified for society '" + title + "'. Using OTHER.");
                s.setCategory(SocietyCategory.OTHER); // Default if missing or blank
            }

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

            // Save events
            List<Map<String, Object>> eventDataList = (List<Map<String, Object>>) soc.get("events");
            if (eventDataList != null) {
                for (Map<String, Object> eventData : eventDataList) {
                    try {
                        Event event = new Event();

                        String eventTitle = (String) eventData.get("title");
                        String eventLocation = (String) eventData.get("location");
                        String dateStr = (String) eventData.get("date");

                        Object durationObj = eventData.get("duration");
                        BigDecimal eventDuration = null;

                        if (durationObj instanceof Number number) {
                            eventDuration = BigDecimal.valueOf(number.doubleValue());
                        } else if (durationObj != null) {
                            System.err.println(
                                "⚠️ Unexpected duration type for event in society '" + title + "': " + durationObj.getClass()
                            );
                        }

                        if (eventTitle == null || eventTitle.isBlank()) {
                            System.err.println("⚠️ Skipping event for society '" + title + "' due to missing title.");
                            continue;
                        }
                        if (eventLocation == null || eventLocation.isBlank()) {
                            System.err.println(
                                "⚠️ Skipping event '" + eventTitle + "' for society '" + title + "' due to missing location."
                            );
                            continue;
                        }
                        if (dateStr == null || dateStr.isBlank()) {
                            System.err.println("⚠️ Skipping event '" + eventTitle + "' for society '" + title + "' due to missing date.");
                            continue;
                        }
                        if (eventDuration == null) {
                            System.err.println(
                                "⚠️ Skipping event '" + eventTitle + "' for society '" + title + "' due to missing duration."
                            );
                            continue;
                        }

                        event.setTitle(eventTitle);
                        event.setLocation(eventLocation);
                        event.setDuration(eventDuration);
                        event.setDate(Instant.parse(dateStr)); // Parse date string

                        event.setDescription((String) eventData.get("description"));

                        Object priceObj = eventData.get("ticketPrice");
                        if (priceObj instanceof Number) {
                            event.setTicketPrice(BigDecimal.valueOf(((Number) priceObj).doubleValue()));
                        } else {
                            event.setTicketPrice(null); // Explicitly set to null if not present or not a number
                        }

                        // Load event poster from file
                        String posterPathStr = (String) eventData.get("eventPosterPath");
                        if (posterPathStr != null && !posterPathStr.isBlank()) {
                            try {
                                Path path = Paths.get(new ClassPathResource("import/" + posterPathStr).getURI());
                                byte[] imageBytes = Files.readAllBytes(path);
                                event.setEventPoster(imageBytes);
                                event.setEventPosterContentType(Files.probeContentType(path));
                            } catch (Exception e) {
                                System.err.println(
                                    "⚠️ Error loading event poster '" +
                                    posterPathStr +
                                    "' for event '" +
                                    eventTitle +
                                    "': " +
                                    e.getMessage()
                                );
                            }
                        }

                        event.setSociety(saved); // Link event to the saved society
                        eventRepository.save(event);
                    } catch (DateTimeParseException e) {
                        System.err.println("⚠️ Error parsing date for event in society '" + title + "': " + e.getMessage());
                    } catch (ClassCastException e) {
                        System.err.println("⚠️ Error casting field type for event in society '" + title + "': " + e.getMessage());
                    } catch (Exception e) {
                        // Catch other potential errors during event processing
                        System.err.println("⚠️ Unexpected error processing event for society '" + title + "': " + e.getMessage());
                        e.printStackTrace(); // Optional: print stack trace for debugging
                    }
                }
            }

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

            // Save feedbacks
            List<Map<String, Object>> feedbackDataList = (List<Map<String, Object>>) soc.get("feedbacks");
            if (feedbackDataList != null) {
                for (Map<String, Object> feedbackData : feedbackDataList) {
                    try {
                        SocietyFeedback feedback = new SocietyFeedback();

                        String comment = (String) feedbackData.get("comment");
                        Object ratingObj = feedbackData.get("rating");
                        String createdDateStr = (String) feedbackData.get("createdDate");

                        if (ratingObj == null) {
                            System.err.println("⚠️ Skipping feedback for society '" + title + "' due to missing rating.");
                            continue;
                        }
                        if (createdDateStr == null || createdDateStr.isBlank()) {
                            System.err.println("⚠️ Skipping feedback for society '" + title + "' due to missing createdDate.");
                            continue;
                        }

                        feedback.setComment(comment); // Comment can be null/blank

                        if (ratingObj instanceof Number) {
                            feedback.setRating(((Number) ratingObj).floatValue());
                        } else {
                            System.err.println("⚠️ Invalid rating type for feedback in society '" + title + "'. Skipping feedback.");
                            continue;
                        }

                        feedback.setCreatedDate(Instant.parse(createdDateStr));
                        feedback.setSociety(saved); // Link feedback to the saved society

                        societyFeedbackRepository.save(feedback);
                    } catch (DateTimeParseException e) {
                        System.err.println("⚠️ Error parsing createdDate for feedback in society '" + title + "': " + e.getMessage());
                    } catch (ClassCastException e) {
                        System.err.println("⚠️ Error casting field type for feedback in society '" + title + "': " + e.getMessage());
                    } catch (Exception e) {
                        System.err.println("⚠️ Unexpected error processing feedback for society '" + title + "': " + e.getMessage());
                        e.printStackTrace();
                    }
                }
            }
        }

        System.out.println("✅ SocietyDataInitializer complete.");
        System.out.println("   ➕ Inserted: " + inserted);
        System.out.println("   ⏭️ Skipped (already exists): " + skipped);
    }
}
