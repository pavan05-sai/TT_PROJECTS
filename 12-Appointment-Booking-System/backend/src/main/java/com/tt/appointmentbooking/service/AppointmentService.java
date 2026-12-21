package com.tt.appointmentbooking.service;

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

@Service
public class AppointmentService {

    private final AppointmentRepository repository;

    public AppointmentService(AppointmentRepository repository) {
        this.repository = repository;
    }

    public List<Appointment> list(AppointmentStatus status) {
        return status == null ? repository.findAllByOrderByAppointmentDateAscAppointmentTimeAsc()
                : repository.findByStatusOrderByAppointmentDateAscAppointmentTimeAsc(status);
    }

    @Transactional
    public Appointment create(AppointmentRequest r) {
        LocalTime time = r.time().withSecond(0).withNano(0);
        validateNotInPast(r.date(), time);
        String key = slotKey(r.date(), time);
        ensureSlotFree(key, null);
        Appointment a = new Appointment();
        a.setStatus(AppointmentStatus.BOOKED);
        a.setSlotKey(key);
        return repository.save(apply(a, r, time));
    }

    /** Only BOOKED appointments can be edited. The new slot must be free. */
    @Transactional
    public Appointment update(Long id, AppointmentRequest r) {
        Appointment a = find(id);
        if (a.getStatus() != AppointmentStatus.BOOKED) {
            throw new BadRequestException("Only booked appointments can be edited (this one is " + a.getStatus().name().toLowerCase() + ")");
        }
        LocalTime time = r.time().withSecond(0).withNano(0);
        validateNotInPast(r.date(), time);
        String key = slotKey(r.date(), time);
        ensureSlotFree(key, id);
        a.setSlotKey(key);
        return repository.save(apply(a, r, time));
    }

    /** BOOKED -> CANCELLED / COMPLETED frees or keeps the slot; CANCELLED -> BOOKED re-takes the slot if still free. */
    @Transactional
    public Appointment changeStatus(Long id, AppointmentStatus status) {
        Appointment a = find(id);
        if (a.getStatus() == status) {
            throw new ConflictException("Appointment is already " + status.name().toLowerCase());
        }
        if (status == AppointmentStatus.BOOKED) {
            String key = slotKey(a.getAppointmentDate(), a.getAppointmentTime());
            ensureSlotFree(key, id);
            a.setSlotKey(key);
        } else if (status == AppointmentStatus.CANCELLED) {
            a.setSlotKey(null);
        }
        a.setStatus(status);
        return repository.save(a);
    }

    @Transactional
    public void delete(Long id) {
        repository.delete(find(id));
    }

    private Appointment find(Long id) {
        return repository.findById(id).orElseThrow(() -> new NotFoundException("Appointment " + id + " not found"));
    }

    /** The slot key exists only while an appointment is active, so a cancelled slot can be booked again. */
    private String slotKey(LocalDate date, LocalTime time) {
        return date + " " + time.withSecond(0).withNano(0);
    }

    private void ensureSlotFree(String key, Long ownId) {
        repository.findBySlotKey(key).ifPresent(other -> {
            if (!other.getId().equals(ownId)) {
                throw new ConflictException("That time slot is already booked. Please choose another date or time");
            }
        });
    }

    private void validateNotInPast(LocalDate date, LocalTime time) {
        if (LocalDateTime.of(date, time).isBefore(LocalDateTime.now())) {
            throw new BadRequestException("Appointment date and time cannot be in the past");
        }
    }

    private Appointment apply(Appointment a, AppointmentRequest r, LocalTime time) {
        a.setStudentName(r.studentName().trim());
        a.setAppointmentDate(r.date());
        a.setAppointmentTime(time);
        a.setPurpose(r.purpose() == null ? null : r.purpose().trim());
        return a;
    }
}
