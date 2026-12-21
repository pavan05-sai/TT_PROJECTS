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
public class CourseService {

    private final CourseRepository courses;
    private final RegistrationRepository registrations;

    public CourseService(CourseRepository courses, RegistrationRepository registrations) {
        this.courses = courses;
        this.registrations = registrations;
    }

    public List<CourseResponse> list() {
        return courses.findAllByOrderByNameAsc().stream().map(this::toResponse).collect(Collectors.toList());
    }

    @Transactional
    public CourseResponse create(CourseRequest r) {
        String name = r.name().trim();
        if (courses.existsByNameIgnoreCase(name)) {
            throw new ConflictException("Course \"" + name + "\" already exists");
        }
        Course c = new Course();
        c.setName(name);
        c.setDurationWeeks(r.durationWeeks());
        return toResponse(courses.save(c));
    }

    @Transactional
    public void delete(Long id) {
        Course c = courses.findById(id).orElseThrow(() -> new NotFoundException("Course " + id + " not found"));
        if (registrations.countByCourseId(id) > 0) {
            throw new ConflictException("Course has registrations. Cancel them before deleting the course");
        }
        courses.delete(c);
    }

    private CourseResponse toResponse(Course c) {
        return new CourseResponse(c.getId(), c.getName(), c.getDurationWeeks(), registrations.countByCourseId(c.getId()));
    }
}
