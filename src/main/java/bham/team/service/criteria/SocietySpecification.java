package bham.team.service.criteria;

import bham.team.domain.*; // For ZonedDateTime, Boolean, Double, etc.
import bham.team.domain.Society; // Specific import
import bham.team.domain.Tag; // Need Tag for joining
import jakarta.persistence.criteria.*; // For criteria API
import java.util.List;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.util.CollectionUtils;
import org.springframework.util.StringUtils;

public class SocietySpecification {

    public static Specification<Society> createSpecification(String query, List<Long> tagIds) {
        Specification<Society> specification = Specification.where(null); // Start with empty specification

        if (StringUtils.hasText(query)) {
            specification = specification.and(hasText(query));
        }

        if (!CollectionUtils.isEmpty(tagIds)) {
            specification = specification.and(hasTags(tagIds));
        }

        // Add other potential static criteria here if needed (e.g., isActive = true)
        // specification = specification.and(isActive());

        return specification;
    }

    private static Specification<Society> hasText(String query) {
        // Creates a predicate that checks if the query string appears in title, tagline, description, or keywords (case-insensitive for pattern)
        return (root, criteriaQuery, criteriaBuilder) -> {
            String likePattern = "%" + query.toLowerCase() + "%";
            Predicate titleMatch = criteriaBuilder.like(criteriaBuilder.lower(root.get("title")), likePattern); // Lower on VARCHAR is fine
            Predicate taglineMatch = criteriaBuilder.like(criteriaBuilder.lower(root.get("tagline")), likePattern); // Lower on VARCHAR is fine
            // Remove lower() for CLOB/TextBlob fields
            Predicate descriptionMatch = criteriaBuilder.like(root.get("description"), likePattern);
            Predicate keywordsMatch = criteriaBuilder.like(root.get("keywords"), likePattern);

            // Optionally search tag labels as well (requires join)
            // Join<Society, Tag> tagJoin = root.join("tags", JoinType.LEFT);
            // Predicate tagLabelMatch = criteriaBuilder.like(criteriaBuilder.lower(tagJoin.get("label")), likePattern);
            // return criteriaBuilder.or(titleMatch, taglineMatch, descriptionMatch, keywordsMatch, tagLabelMatch);

            return criteriaBuilder.or(titleMatch, taglineMatch, descriptionMatch, keywordsMatch);
        };
    }

    private static Specification<Society> hasTags(List<Long> tagIds) {
        // Creates a predicate that requires the society to have *at least one* of the specified tags
        // Using a subquery might be more efficient for "has ALL tags" logic if needed later
        return (root, criteriaQuery, criteriaBuilder) -> {
            // Ensure distinct societies if one society matches multiple tags in the list:
            criteriaQuery.distinct(true);
            Join<Society, Tag> tagJoin = root.join("tags"); // Inner join ensures only societies with tags are considered
            return tagJoin.get("id").in(tagIds);
        };
    }

    private static Specification<Society> isActive() {
        // Example: Add a filter for active societies
        return (root, query, criteriaBuilder) -> criteriaBuilder.isTrue(root.get("active"));
    }
}
