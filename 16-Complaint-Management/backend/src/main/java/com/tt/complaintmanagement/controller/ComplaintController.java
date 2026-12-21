package com.tt.complaintmanagement.controller;

import com.tt.complaintmanagement.entity.*;
import com.tt.complaintmanagement.repository.*;
import com.tt.complaintmanagement.dto.*;
import com.tt.complaintmanagement.exception.*;
import com.tt.complaintmanagement.service.*;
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
@RequestMapping("/api/complaints")
public class ComplaintController {

    private final ComplaintService service;

    public ComplaintController(ComplaintService service) {
        this.service = service;
    }

    /** List complaints (newest first); optional filter ?status=OPEN|IN_PROGRESS|RESOLVED */
    @GetMapping
    public List<Complaint> list(@RequestParam(required = false) ComplaintStatus status) {
        return service.list(status);
    }

    /** Counts of total, open, in-progress and resolved complaints */
    @GetMapping("/summary")
    public ComplaintSummary summary() {
        return service.summary();
    }

    /** Look up a complaint by its generated ID, e.g. /api/complaints/track/CMP-00001 */
    @GetMapping("/track/{code}")
    public Complaint track(@PathVariable String code) {
        return service.track(code);
    }

    /** Submit a complaint (title, description, category); the backend generates the ID and sets status OPEN */
    @PostMapping
    public ResponseEntity<Complaint> submit(@Valid @RequestBody ComplaintRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.submit(request));
    }

    /** Update status to OPEN, IN_PROGRESS or RESOLVED, body {"status":"RESOLVED"} */
    @PatchMapping("/{id}/status")
    public Complaint changeStatus(@PathVariable Long id, @Valid @RequestBody ComplaintStatusRequest request) {
        return service.changeStatus(id, request.status());
    }
}
