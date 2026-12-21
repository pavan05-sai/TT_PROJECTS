package com.tt.eventregistration.controller;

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

@RestController
@RequestMapping("/api")
public class EventController {

    private final EventService service;

    public EventController(EventService service) {
        this.service = service;
    }

    /** List events by date, each with its registration count and a closed flag for past events */
    @GetMapping("/events")
    public List<EventResponse> list() {
        return service.list();
    }

    /** Get one event */
    @GetMapping("/events/{id}")
    public EventResponse get(@PathVariable Long id) {
        return service.get(id);
    }

    /** Create an event (name, date, venue, description) */
    @PostMapping("/events")
    public ResponseEntity<EventResponse> create(@Valid @RequestBody EventRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.create(request));
    }

    /** Delete an event together with its registrations */
    @DeleteMapping("/events/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }

    /** List the participants registered for an event */
    @GetMapping("/events/{eventId}/participants")
    public List<ParticipantResponse> participants(@PathVariable Long eventId) {
        return service.participantsOf(eventId);
    }

    /** Register a participant (name + email) for an event; duplicates and past events are rejected */
    @PostMapping("/events/{eventId}/participants")
    public ResponseEntity<ParticipantResponse> register(@PathVariable Long eventId, @Valid @RequestBody ParticipantRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.register(eventId, request));
    }

    /** Cancel a participant's registration */
    @DeleteMapping("/participants/{participantId}")
    public ResponseEntity<Void> unregister(@PathVariable Long participantId) {
        service.unregister(participantId);
        return ResponseEntity.noContent().build();
    }
}
