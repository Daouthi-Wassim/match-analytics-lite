package com.matchanalytics.service;

import com.matchanalytics.entity.Event;
import com.matchanalytics.repository.EventRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class EventService {
    
    @Autowired
    private EventRepository eventRepository;
    
    public Event createEvent(Event event) {
        return eventRepository.save(event);
    }
}
