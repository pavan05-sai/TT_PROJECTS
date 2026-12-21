package com.tt.attendancetracker.service;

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

@Service
public class AttendanceService {

    private final StudentRepository students;
    private final AttendanceRecordRepository records;

    public AttendanceService(StudentRepository students, AttendanceRecordRepository records) {
        this.students = students;
        this.records = records;
    }

    /** Every student with the attendance saved for the date (status null = not marked yet) plus totals. */
    @Transactional(readOnly = true)
    public DailyAttendance forDate(LocalDate date) {
        Map<Long, AttendanceRecord> byStudent = new HashMap<>();
        for (AttendanceRecord r : records.findByAttendanceDate(date)) {
            byStudent.put(r.getStudent().getId(), r);
        }
        List<AttendanceRow> rows = new ArrayList<>();
        long present = 0;
        long absent = 0;
        List<Student> all = students.findAllByOrderByRollNumberAsc();
        for (Student s : all) {
            AttendanceRecord rec = byStudent.get(s.getId());
            if (rec != null) {
                if (rec.getStatus() == AttendanceStatus.PRESENT) {
                    present++;
                } else {
                    absent++;
                }
            }
            rows.add(new AttendanceRow(s.getId(), s.getName(), s.getRollNumber(),
                    rec == null ? null : rec.getId(), rec == null ? null : rec.getStatus()));
        }
        return new DailyAttendance(date, all.size(), present, absent, all.size() - present - absent, rows);
    }

    /** Creates the record; a second record for the same student and date is rejected. */
    @Transactional
    public AttendanceRow mark(MarkRequest r) {
        Student s = students.findById(r.studentId())
                .orElseThrow(() -> new NotFoundException("Student " + r.studentId() + " not found"));
        if (records.existsByStudentIdAndAttendanceDate(s.getId(), r.date())) {
            throw new ConflictException("Attendance for " + s.getRollNumber() + " is already recorded on " + r.date()
                    + ". Change the existing record instead");
        }
        AttendanceRecord rec = new AttendanceRecord();
        rec.setStudent(s);
        rec.setAttendanceDate(r.date());
        rec.setStatus(r.status());
        AttendanceRecord saved = records.save(rec);
        return new AttendanceRow(s.getId(), s.getName(), s.getRollNumber(), saved.getId(), saved.getStatus());
    }

    @Transactional
    public AttendanceRow changeStatus(Long attendanceId, AttendanceStatus status) {
        AttendanceRecord rec = records.findById(attendanceId)
                .orElseThrow(() -> new NotFoundException("Attendance record " + attendanceId + " not found"));
        rec.setStatus(status);
        AttendanceRecord saved = records.save(rec);
        Student s = saved.getStudent();
        return new AttendanceRow(s.getId(), s.getName(), s.getRollNumber(), saved.getId(), saved.getStatus());
    }

    @Transactional
    public void delete(Long attendanceId) {
        AttendanceRecord rec = records.findById(attendanceId)
                .orElseThrow(() -> new NotFoundException("Attendance record " + attendanceId + " not found"));
        records.delete(rec);
    }
}
