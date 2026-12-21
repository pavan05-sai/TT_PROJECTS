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
public class StudentService {

    private final StudentRepository students;
    private final AttendanceRecordRepository records;

    public StudentService(StudentRepository students, AttendanceRecordRepository records) {
        this.students = students;
        this.records = records;
    }

    public List<Student> list() {
        return students.findAllByOrderByRollNumberAsc();
    }

    @Transactional
    public Student create(StudentRequest r) {
        String roll = r.rollNumber().trim().toUpperCase();
        if (students.existsByRollNumber(roll)) {
            throw new ConflictException("Roll number " + roll + " already exists");
        }
        Student s = new Student();
        s.setName(r.name().trim());
        s.setRollNumber(roll);
        return students.save(s);
    }

    /** Deleting a student also deletes that student's attendance records. */
    @Transactional
    public void delete(Long id) {
        Student s = students.findById(id).orElseThrow(() -> new NotFoundException("Student " + id + " not found"));
        records.deleteByStudentId(id);
        students.delete(s);
    }
}
