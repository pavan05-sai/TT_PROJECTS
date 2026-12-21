package com.tt.trainingbatch.controller;

import com.tt.trainingbatch.entity.*;
import com.tt.trainingbatch.repository.*;
import com.tt.trainingbatch.dto.*;
import com.tt.trainingbatch.exception.*;
import com.tt.trainingbatch.service.*;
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
public class BatchController {

    private final BatchService service;

    public BatchController(BatchService service) {
        this.service = service;
    }

    /** List batches with their students and student count */
    @GetMapping("/batches")
    public List<BatchResponse> list() {
        return service.list();
    }

    /** Create a batch (batch name, course name, start date) */
    @PostMapping("/batches")
    public ResponseEntity<BatchResponse> create(@Valid @RequestBody BatchRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.create(request));
    }

    /** Delete a batch and its students */
    @DeleteMapping("/batches/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }

    /** Add a student (name, roll number) to a batch; duplicate roll number in the same batch returns 409 */
    @PostMapping("/batches/{batchId}/students")
    public ResponseEntity<StudentView> addStudent(@PathVariable Long batchId, @Valid @RequestBody StudentRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.addStudent(batchId, request));
    }

    /** Remove a student from their batch */
    @DeleteMapping("/students/{studentId}")
    public ResponseEntity<Void> removeStudent(@PathVariable Long studentId) {
        service.removeStudent(studentId);
        return ResponseEntity.noContent().build();
    }

    /** Search students by roll number across all batches: ?roll=22CS */
    @GetMapping("/students/search")
    public List<StudentView> search(@RequestParam String roll) {
        return service.searchByRoll(roll);
    }
}
