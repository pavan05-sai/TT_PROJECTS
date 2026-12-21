package com.tt.miniprojects.controller;

import com.tt.miniprojects.entity.*;
import com.tt.miniprojects.repository.*;
import com.tt.miniprojects.dto.*;
import com.tt.miniprojects.exception.*;
import com.tt.miniprojects.service.*;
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
@RequestMapping("/api/projects")
public class ProjectController {

    private final ProjectService service;

    public ProjectController(ProjectService service) {
        this.service = service;
    }

    /** List projects by deadline; optional filter ?status=NOT_STARTED|IN_PROGRESS|COMPLETED */
    @GetMapping
    public List<ProjectResponse> list(@RequestParam(required = false) ProjectStatus status) {
        return service.list(status);
    }

    /** Counts of total and per-status projects */
    @GetMapping("/summary")
    public ProjectSummary summary() {
        return service.summary();
    }

    /** Add a project (name, description, start date, deadline; status defaults to NOT_STARTED) */
    @PostMapping
    public ResponseEntity<ProjectResponse> create(@Valid @RequestBody ProjectRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.create(request));
    }

    /** Update project details and status */
    @PutMapping("/{id}")
    public ProjectResponse update(@PathVariable Long id, @Valid @RequestBody ProjectRequest request) {
        return service.update(id, request);
    }

    /** Update only the status, body {"status":"IN_PROGRESS"} */
    @PatchMapping("/{id}/status")
    public ProjectResponse changeStatus(@PathVariable Long id, @Valid @RequestBody ProjectStatusRequest request) {
        return service.changeStatus(id, request.status());
    }

    /** Delete a project */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
