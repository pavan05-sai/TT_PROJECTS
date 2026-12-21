package com.tt.eventregistration.service;

import com.tt.eventregistration.entity.*;
import com.tt.eventregistration.repository.*;
import com.tt.eventregistration.dto.*;
import com.tt.eventregistration.exception.*;
import com.tt.eventregistration.service.*;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.*;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class EventService {

    private final EventRepository events;
    private final ParticipantRepository participants;

    public EventService(EventRepository events, ParticipantRepository participants) {
        this.events = events;
        this.participants = participants;
    }

    public List<EventResponse> list() {
        return events.findAllByOrderByEventDateAscIdAsc().stream().map(this::toResponse).collect(Collectors.toList());
    }

    public EventResponse get(Long id) {
        return toResponse(find(id));
    }

    @Transactional
    public EventResponse create(EventRequest r) {
        Event e = new Event();
        e.setName(r.name().trim());
        e.setEventDate(r.eventDate());
        e.setVenue(r.venue().trim());
        e.setDescription(r.description() == null ? null : r.description().trim());
        return toResponse(events.save(e));
    }

    /** Deleting an event also deletes its registrations. */
    @Transactional
    public void delete(Long id) {
        Event e = find(id);
        participants.deleteByEventId(id);
        events.delete(e);
    }

    @Transactional(readOnly = true)
    public List<ParticipantResponse> participantsOf(Long eventId) {
        find(eventId);
        return participants.findByEventIdOrderByRegisteredAtAsc(eventId).stream()
                .map(this::toParticipant).collect(Collectors.toList());
    }

    @Transactional
    public ParticipantResponse register(Long eventId, ParticipantRequest r) {
        Event e = find(eventId);
        if (e.getEventDate().isBefore(LocalDate.now())) {
            throw new BadRequestException("Registration is closed: \"" + e.getName() + "\" already took place on " + e.getEventDate());
        }
        String email = r.email().trim().toLowerCase();
        if (participants.existsByEventIdAndEmailIgnoreCase(eventId, email)) {
            throw new ConflictException(email + " is already registered for " + e.getName());
        }
        Participant p = new Participant();
        p.setEvent(e);
        p.setParticipantName(r.participantName().trim());
        p.setEmail(email);
        p.setRegisteredAt(LocalDateTime.now());
        return toParticipant(participants.save(p));
    }

    @Transactional
    public void unregister(Long participantId) {
        Participant p = participants.findById(participantId)
                .orElseThrow(() -> new NotFoundException("Registration " + participantId + " not found"));
        participants.delete(p);
    }

    private Event find(Long id) {
        return events.findById(id).orElseThrow(() -> new NotFoundException("Event " + id + " not found"));
    }

    private EventResponse toResponse(Event e) {
        return new EventResponse(e.getId(), e.getName(), e.getEventDate(), e.getVenue(), e.getDescription(),
                participants.countByEventId(e.getId()), e.getEventDate().isBefore(LocalDate.now()));
    }

    private ParticipantResponse toParticipant(Participant p) {
        return new ParticipantResponse(p.getId(), p.getEvent().getId(), p.getEvent().getName(),
                p.getParticipantName(), p.getEmail(), p.getRegisteredAt());
    }
}
