package bham.team.service;

import bham.team.domain.Event;
import bham.team.repository.EventRepository;
import java.util.Optional;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class EventService {

    private final EventRepository eventRepository;

    public EventService(EventRepository eventRepository) {
        this.eventRepository = eventRepository;
    }

    @Transactional(readOnly = true)
    public Optional<Event> findOneWithSociety(Long id) {
        return eventRepository.findOneWithSociety(id); //Use custom method defined in repository
    }
}
