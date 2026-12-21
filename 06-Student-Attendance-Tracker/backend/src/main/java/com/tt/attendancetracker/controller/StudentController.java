package com.tt.attendancetracker.controller;

import com.tt.attendancetracker.entity.*;
import com.tt.attendancetracker.repository.*;
import com.tt.attendancetracker.dto.*;
import com.tt.attendancetracker.exception.*;
import com.tt.attendancetracker.service.*;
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
@RequestMapping("/api/students")
public class StudentController {

    private final StudentService service;

    public StudentController(StudentService service) {
        this.service = service;
    }

    /** List all students ordered by roll number */
    @GetMapping
    public List<Student> list() {
        return service.list();
    }

    /** Add a student (name and unique roll number) */
    @PostMapping
    public ResponseEntity<Student> create(@Valid @RequestBody StudentRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.create(request));
    }

    /** Delete a student and that student's attendance records */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
