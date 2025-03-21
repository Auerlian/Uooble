package bham.team.service;

import bham.team.domain.Society;
import bham.team.domain.UserPreferences;
import bham.team.repository.SocietyRepository;
import bham.team.service.dto.SocietyDTO;
import bham.team.service.mapper.SocietyMapper;
import java.util.Arrays;
import java.util.List;
import java.util.List;
import java.util.stream.Collectors;
import java.util.stream.Collectors;
import org.springframework.stereotype.Service;

@Service
public class RecommendationService {

    private final SocietyRepository societyRepository;
    private final SocietyMapper societyMapper;

    public RecommendationService(SocietyRepository societyRepository, SocietyMapper societyMapper) {
        this.societyRepository = societyRepository;
        this.societyMapper = societyMapper;
    }

    public List<SocietyDTO> recommend(UserPreferences preferences) {
        if (preferences == null || preferences.getPreferredCategories() == null) {
            return List.of(); // 没有偏好，返回空
        }

        String[] preferredCategories = preferences.getPreferredCategories().split(",");

        List<Society> matched = societyRepository
            .findAll()
            .stream()
            .filter(
                society ->
                    society.getCategory() != null &&
                    Arrays.stream(preferredCategories)
                        .map(String::trim)
                        .filter(cat -> !cat.isEmpty())
                        .anyMatch(cat -> society.getCategory().name().equalsIgnoreCase(cat))
            )
            .collect(Collectors.toList());

        return societyMapper.toDto(matched);
    }
}
