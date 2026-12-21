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
import org.springframework.format.annotation.DateTimeFormat;
@RestController
@RequestMapping("/api/attendance")
public class AttendanceController {

    private final AttendanceService service;

    public AttendanceController(AttendanceService service) {
        this.service = service;
    }

    /** Attendance sheet for a date: ?date=2026-10-25 (every student, status and present/absent totals) */
    @GetMapping
    public DailyAttendance forDate(@RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        return service.forDate(date);
    }

    /** Mark a student Present or Absent for a date (one record per student per date, else 409) */
    @PostMapping
    public ResponseEntity<AttendanceRow> mark(@Valid @RequestBody MarkRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.mark(request));
    }

    /** Change an existing record's status (PRESENT / ABSENT) */
    @PutMapping("/{id}")
    public AttendanceRow changeStatus(@PathVariable Long id, @Valid @RequestBody StatusChangeRequest request) {
        return service.changeStatus(id, request.status());
    }

    /** Remove an attendance record (student becomes "not marked" for that date) */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
