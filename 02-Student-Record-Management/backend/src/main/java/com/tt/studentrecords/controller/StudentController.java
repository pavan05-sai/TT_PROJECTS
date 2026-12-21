package com.tt.studentrecords.controller;

import com.tt.studentrecords.entity.*;
import com.tt.studentrecords.repository.*;
import com.tt.studentrecords.dto.*;
import com.tt.studentrecords.exception.*;
import com.tt.studentrecords.service.*;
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

    /** Search students by roll number (partial match): ?roll=21CS */
    @GetMapping("/search")
    public List<Student> search(@RequestParam(required = false) String roll) {
        return service.searchByRoll(roll);
    }

    /** Total number of registered students and average marks */
    @GetMapping("/stats")
    public StudentStats stats() {
        return service.stats();
    }

    /** Get one student by id */
    @GetMapping("/{id}")
    public Student get(@PathVariable Long id) {
        return service.get(id);
    }

    /** Add a student (roll number must be unique, marks 0-100) */
    @PostMapping
    public ResponseEntity<Student> create(@Valid @RequestBody StudentRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.create(request));
    }

    /** Update a student's details */
    @PutMapping("/{id}")
    public Student update(@PathVariable Long id, @Valid @RequestBody StudentRequest request) {
        return service.update(id, request);
    }

    /** Delete a student record */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
