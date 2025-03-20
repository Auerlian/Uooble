package bham.team.service;

import bham.team.domain.SearchEngine;
import bham.team.domain.Society;
import bham.team.repository.SearchEngineRepository;
import bham.team.repository.SocietyRepository;
import bham.team.service.dto.SearchEngineDTO;
import java.time.Instant;
import java.util.List;
import java.util.stream.Collectors;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class SearchEngineService {

    private final SocietyRepository societyRepository;

    public SearchEngineService(SocietyRepository societyRepository) {
        this.societyRepository = societyRepository;
    }

    public SearchEngineDTO search(String query) {
        String lowerQuery = query.toLowerCase();
        List<Society> matchingSocieties = societyRepository
            .findAll()
            .stream()
            .filter(
                society ->
                    society.getTitle().toLowerCase().contains(lowerQuery) ||
                    (society.getSearchInfo() != null && society.getSearchInfo().toLowerCase().contains(lowerQuery)) ||
                    (society.getKeywords() != null && society.getKeywords().toLowerCase().contains(lowerQuery))
            )
            .collect(Collectors.toList());
        List<String> matchedSocietyTitles = matchingSocieties.stream().map(Society::getTitle).collect(Collectors.toList());
        return new SearchEngineDTO(query, Instant.now(), matchedSocietyTitles);
    }
}
