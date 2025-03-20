package bham.team.service.dto;

import java.time.Instant;
import java.util.List;

public class SearchEngineDTO {

    private String query;
    private Instant timestamp;
    private List<String> matchedSocieties;

    public SearchEngineDTO(String query, Instant timestamp, List<String> matchedSocieties) {
        this.query = query;
        this.timestamp = timestamp;
        this.matchedSocieties = matchedSocieties;
    }

    public String getQuery() {
        return query;
    }

    public Instant getTimestamp() {
        return timestamp;
    }

    public List<String> getMatchedSocieties() {
        return matchedSocieties;
    }
}
