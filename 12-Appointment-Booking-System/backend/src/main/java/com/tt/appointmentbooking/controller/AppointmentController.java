package com.tt.appointmentbooking.controller;

import com.tt.appointmentbooking.entity.*;
import com.tt.appointmentbooking.repository.*;
import com.tt.appointmentbooking.dto.*;
import com.tt.appointmentbooking.exception.*;
import com.tt.appointmentbooking.service.*;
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
@RequestMapping("/api/appointments")
public class AppointmentController {

    private final AppointmentService service;

    public AppointmentController(AppointmentService service) {
        this.service = service;
    }

    /** List appointments by date/time; optional filter ?status=BOOKED|COMPLETED|CANCELLED */
    @GetMapping
    public List<Appointment> list(@RequestParam(required = false) AppointmentStatus status) {
        return service.list(status);
    }

    /** Book an appointment (student name, date, time); a taken slot returns 409 */
    @PostMapping
    public ResponseEntity<Appointment> create(@Valid @RequestBody AppointmentRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.create(request));
    }

    /** Edit a booked appointment (name, date, time, purpose) */
    @PutMapping("/{id}")
    public Appointment update(@PathVariable Long id, @Valid @RequestBody AppointmentRequest request) {
        return service.update(id, request);
    }

    /** Change status: BOOKED, COMPLETED or CANCELLED, body {"status":"CANCELLED"} */
    @PatchMapping("/{id}/status")
    public Appointment changeStatus(@PathVariable Long id, @Valid @RequestBody AppointmentStatusRequest request) {
        return service.changeStatus(id, request.status());
    }

    /** Delete an appointment permanently */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
