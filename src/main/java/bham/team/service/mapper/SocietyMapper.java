package bham.team.service.mapper;

import bham.team.domain.Society;
import bham.team.service.dto.SocialMediaProfileDTO;
import bham.team.service.dto.SocietyDTO;
import java.util.List;
import java.util.stream.Collectors;
import org.springframework.stereotype.Component;

@Component
public class SocietyMapper {

    public SocietyDTO toDto(Society society) {
        if (society == null) return null;

        SocietyDTO dto = new SocietyDTO();
        dto.setId(society.getId());
        dto.setTitle(society.getTitle());
        dto.setTagline(society.getTagline());
        dto.setEmail(society.getEmail());

        // Map the social media profiles:
        dto.setSocialMediaProfiles(society.getSocialMediaProfiles().stream().map(SocialMediaProfileDTO::new).collect(Collectors.toList()));
        return dto;
    }

    public List<SocietyDTO> toDto(List<Society> entities) {
        return entities.stream().map(this::toDto).collect(Collectors.toList());
    }
}
