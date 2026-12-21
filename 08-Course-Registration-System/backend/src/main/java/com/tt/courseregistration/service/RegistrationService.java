package com.tt.courseregistration.service;

import com.tt.courseregistration.entity.*;
import com.tt.courseregistration.repository.*;
import com.tt.courseregistration.dto.*;
import com.tt.courseregistration.exception.*;
import com.tt.courseregistration.service.*;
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
public class RegistrationService {

    private final CourseRepository courses;
    private final RegistrationRepository registrations;

    public RegistrationService(CourseRepository courses, RegistrationRepository registrations) {
        this.courses = courses;
        this.registrations = registrations;
    }

    @Transactional(readOnly = true)
    public List<RegistrationResponse> list() {
        return registrations.findAllByOrderByRegisteredAtDesc().stream()
                .map(r -> toResponse(r, null)).collect(Collectors.toList());
    }

    @Transactional
    public RegistrationResponse register(RegistrationRequest r) {
        Course course = courses.findById(r.courseId())
                .orElseThrow(() -> new NotFoundException("Course " + r.courseId() + " not found"));
        String email = r.email().trim().toLowerCase();
        if (registrations.existsByEmailIgnoreCaseAndCourseId(email, course.getId())) {
            throw new ConflictException(email + " is already registered for " + course.getName());
        }
        Registration reg = new Registration();
        reg.setStudentName(r.studentName().trim());
        reg.setEmail(email);
        reg.setCourse(course);
        reg.setRegisteredAt(LocalDateTime.now());
        Registration saved = registrations.save(reg);
        return toResponse(saved, "Registration confirmed: " + saved.getStudentName() + " is registered for " + course.getName());
    }

    @Transactional
    public void cancel(Long id) {
        Registration reg = registrations.findById(id)
                .orElseThrow(() -> new NotFoundException("Registration " + id + " not found"));
        registrations.delete(reg);
    }

    private RegistrationResponse toResponse(Registration r, String message) {
        return new RegistrationResponse(r.getId(), r.getStudentName(), r.getEmail(), r.getCourse().getId(),
                r.getCourse().getName(), r.getRegisteredAt(), message);
    }
}
