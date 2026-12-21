package com.tt.jobtracker.controller;

import com.tt.jobtracker.entity.*;
import com.tt.jobtracker.repository.*;
import com.tt.jobtracker.dto.*;
import com.tt.jobtracker.exception.*;
import com.tt.jobtracker.service.*;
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
@RequestMapping("/api/applications")
public class JobController {

    private final JobService service;

    public JobController(JobService service) {
        this.service = service;
    }

    /** List applications (newest first); optional filter ?status=APPLIED|INTERVIEW|SELECTED|REJECTED */
    @GetMapping
    public List<JobApplication> list(@RequestParam(required = false) ApplicationStatus status) {
        return service.list(status);
    }

    /** Total applications recorded, count for the filter and counts per status */
    @GetMapping("/summary")
    public JobSummary summary(@RequestParam(required = false) ApplicationStatus status) {
        return service.summary(status);
    }

    /** Add an application (status defaults to APPLIED) */
    @PostMapping
    public ResponseEntity<JobApplication> create(@Valid @RequestBody JobRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.create(request));
    }

    /** Edit application details */
    @PutMapping("/{id}")
    public JobApplication update(@PathVariable Long id, @Valid @RequestBody JobRequest request) {
        return service.update(id, request);
    }

    /** Update only the status, body {"status":"INTERVIEW"} */
    @PatchMapping("/{id}/status")
    public JobApplication changeStatus(@PathVariable Long id, @Valid @RequestBody JobStatusRequest request) {
        return service.changeStatus(id, request.status());
    }

    /** Delete an application */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
