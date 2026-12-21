package com.tt.habittracker.controller;

import com.tt.habittracker.entity.*;
import com.tt.habittracker.repository.*;
import com.tt.habittracker.dto.*;
import com.tt.habittracker.exception.*;
import com.tt.habittracker.service.*;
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
import org.springframework.format.annotation.DateTimeFormat;
@RestController
@RequestMapping("/api/habits")
public class HabitController {

    private final HabitService service;

    public HabitController(HabitService service) {
        this.service = service;
    }

    /** List all habits alphabetically */
    @GetMapping
    public List<Habit> list() {
        return service.list();
    }

    /** Completed and pending habits for a date: ?date=2026-10-25 */
    @GetMapping("/overview")
    public DayOverview overview(@RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        return service.overview(date);
    }

    /** Add a habit (name must be unique) */
    @PostMapping
    public ResponseEntity<Habit> create(@Valid @RequestBody HabitRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.create(request));
    }

    /** Rename a habit */
    @PutMapping("/{id}")
    public Habit rename(@PathVariable Long id, @Valid @RequestBody HabitRequest request) {
        return service.rename(id, request);
    }

    /** Delete a habit and its completion records */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }

    /** Mark a habit completed on a date, body {"date":"2026-10-25"}; a second completion for the same date returns 409 */
    @PostMapping("/{id}/completions")
    public ResponseEntity<HabitStatus> complete(@PathVariable Long id, @Valid @RequestBody CompletionRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.complete(id, request.date()));
    }

    /** Undo a completion: ?date=2026-10-25 */
    @DeleteMapping("/{id}/completions")
    public HabitStatus undo(@PathVariable Long id, @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        return service.undo(id, date);
    }
}
