package bham.team.service.criteria;

import bham.team.domain.Event; // Specific import
import jakarta.persistence.criteria.*; // For criteria API
import java.time.Instant; // Need Instant for date comparison
import java.time.LocalDate;
import java.time.LocalTime;
import java.time.ZoneId;
import java.time.ZoneOffset;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.util.StringUtils;

public class EventSpecification {

    public static Specification<Event> createSpecification(String query, LocalDate startDate, LocalDate endDate) {
        Specification<Event> specification = Specification.where(null);

        if (StringUtils.hasText(query)) {
            specification = specification.and(hasText(query));
        }

        if (startDate != null) {
            specification = specification.and(isAfterOrOnStartDate(startDate));
        }

        if (endDate != null) {
            specification = specification.and(isBeforeOrOnEndDate(endDate));
        }

        // Add other criteria if needed

        return specification;
    }

    private static Specification<Event> hasText(String query) {
        // Checks if the query string appears in title, description, or location (case-insensitive)
        return (root, criteriaQuery, criteriaBuilder) -> {
            String likePattern = "%" + query.toLowerCase() + "%";
            // Explicitly cast to String.class for LIKE operation
            Predicate titleMatch = criteriaBuilder.like(criteriaBuilder.lower(root.get("title").as(String.class)), likePattern);
            Predicate descriptionMatch = criteriaBuilder.like(criteriaBuilder.lower(root.get("description").as(String.class)), likePattern);
            Predicate locationMatch = criteriaBuilder.like(criteriaBuilder.lower(root.get("location").as(String.class)), likePattern);
            return criteriaBuilder.or(titleMatch, descriptionMatch, locationMatch);
        };
    }

    private static Specification<Event> isAfterOrOnStartDate(LocalDate startDate) {
        // Event date (Instant) >= start of the startDate (LocalDate)
        return (root, query, criteriaBuilder) -> {
            Instant startOfDay = startDate.atStartOfDay(ZoneId.systemDefault()).toInstant(); // Use system default or UTC: ZoneOffset.UTC
            return criteriaBuilder.greaterThanOrEqualTo(root.get("date"), startOfDay);
        };
    }

    private static Specification<Event> isBeforeOrOnEndDate(LocalDate endDate) {
        // Event date (Instant) <= end of the endDate (LocalDate)
        return (root, query, criteriaBuilder) -> {
            Instant endOfDay = endDate.atTime(LocalTime.MAX).atZone(ZoneId.systemDefault()).toInstant(); // End of the day
            return criteriaBuilder.lessThanOrEqualTo(root.get("date"), endOfDay);
        };
    }
}
