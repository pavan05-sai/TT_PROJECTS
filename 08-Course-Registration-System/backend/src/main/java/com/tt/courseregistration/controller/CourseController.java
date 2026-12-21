package com.tt.courseregistration.controller;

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

@RestController
@RequestMapping("/api/courses")
public class CourseController {

    private final CourseService service;

    public CourseController(CourseService service) {
        this.service = service;
    }

    /** List courses with their duration and number of registrations */
    @GetMapping
    public List<CourseResponse> list() {
        return service.list();
    }

    /** Add a course (name + duration in weeks) */
    @PostMapping
    public ResponseEntity<CourseResponse> create(@Valid @RequestBody CourseRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.create(request));
    }

    /** Delete a course (only when it has no registrations) */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
