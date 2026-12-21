package com.tt.studentrecords.service;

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

@Service
public class StudentService {

    private final StudentRepository repository;

    public StudentService(StudentRepository repository) {
        this.repository = repository;
    }

    public List<Student> list() {
        return repository.findAllByOrderByRollNumberAsc();
    }

    /** Partial, case-insensitive roll number search. */
    public List<Student> searchByRoll(String roll) {
        if (roll == null || roll.isBlank()) {
            return list();
        }
        return repository.findByRollNumberContainingIgnoreCaseOrderByRollNumberAsc(roll.trim());
    }

    public Student get(Long id) {
        return repository.findById(id).orElseThrow(() -> new NotFoundException("Student " + id + " not found"));
    }

    public StudentStats stats() {
        double avg = Math.round(repository.averageMarks() * 100.0) / 100.0;
        return new StudentStats(repository.count(), avg);
    }

    @Transactional
    public Student create(StudentRequest r) {
        String roll = normalise(r.rollNumber());
        if (repository.existsByRollNumber(roll)) {
            throw new ConflictException("Roll number " + roll + " already exists");
        }
        return repository.save(apply(new Student(), r, roll));
    }

    @Transactional
    public Student update(Long id, StudentRequest r) {
        Student s = get(id);
        String roll = normalise(r.rollNumber());
        repository.findByRollNumber(roll).ifPresent(other -> {
            if (!other.getId().equals(id)) {
                throw new ConflictException("Roll number " + roll + " already belongs to another student");
            }
        });
        return repository.save(apply(s, r, roll));
    }

    @Transactional
    public void delete(Long id) {
        repository.delete(get(id));
    }

    private String normalise(String roll) {
        return roll.trim().toUpperCase();
    }

    private Student apply(Student s, StudentRequest r, String roll) {
        s.setName(r.name().trim());
        s.setRollNumber(roll);
        s.setBranch(r.branch().trim());
        s.setMarks(r.marks());
        return s;
    }
}
