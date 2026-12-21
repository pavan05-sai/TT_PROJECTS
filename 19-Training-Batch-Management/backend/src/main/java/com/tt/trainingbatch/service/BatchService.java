package com.tt.trainingbatch.service;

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

@Service
public class BatchService {

    private final BatchRepository batches;
    private final BatchStudentRepository students;

    public BatchService(BatchRepository batches, BatchStudentRepository students) {
        this.batches = batches;
        this.students = students;
    }

    @Transactional(readOnly = true)
    public List<BatchResponse> list() {
        return batches.findAllByOrderByStartDateDescIdDesc().stream().map(this::toResponse).collect(Collectors.toList());
    }

    @Transactional
    public BatchResponse create(BatchRequest r) {
        String name = r.batchName().trim();
        if (batches.existsByBatchNameIgnoreCase(name)) {
            throw new ConflictException("Batch \"" + name + "\" already exists");
        }
        Batch b = new Batch();
        b.setBatchName(name);
        b.setCourseName(r.courseName().trim());
        b.setStartDate(r.startDate());
        return toResponse(batches.save(b));
    }

    /** Deleting a batch also removes its students. */
    @Transactional
    public void delete(Long id) {
        Batch b = find(id);
        students.deleteByBatchId(id);
        batches.delete(b);
    }

    /** The same roll number cannot be added twice to the SAME batch (it may exist in another batch). */
    @Transactional
    public StudentView addStudent(Long batchId, StudentRequest r) {
        Batch b = find(batchId);
        String roll = r.rollNumber().trim().toUpperCase();
        if (students.existsByBatchIdAndRollNumber(batchId, roll)) {
            throw new ConflictException("Roll number " + roll + " is already in batch " + b.getBatchName());
        }
        BatchStudent s = new BatchStudent();
        s.setBatch(b);
        s.setName(r.name().trim());
        s.setRollNumber(roll);
        return toView(students.save(s));
    }

    @Transactional
    public void removeStudent(Long studentId) {
        BatchStudent s = students.findById(studentId)
                .orElseThrow(() -> new NotFoundException("Student " + studentId + " not found"));
        students.delete(s);
    }

    /** Partial roll-number search across all batches. */
    @Transactional(readOnly = true)
    public List<StudentView> searchByRoll(String roll) {
        if (roll == null || roll.isBlank()) {
            throw new BadRequestException("Enter a roll number to search");
        }
        return students.findByRollNumberContainingIgnoreCaseOrderByRollNumberAsc(roll.trim()).stream()
                .map(this::toView).collect(Collectors.toList());
    }

    private Batch find(Long id) {
        return batches.findById(id).orElseThrow(() -> new NotFoundException("Batch " + id + " not found"));
    }

    private StudentView toView(BatchStudent s) {
        return new StudentView(s.getId(), s.getName(), s.getRollNumber(), s.getBatch().getId(), s.getBatch().getBatchName());
    }

    private BatchResponse toResponse(Batch b) {
        List<StudentView> list = students.findByBatchIdOrderByRollNumberAsc(b.getId()).stream()
                .map(this::toView).collect(Collectors.toList());
        return new BatchResponse(b.getId(), b.getBatchName(), b.getCourseName(), b.getStartDate(), list.size(), list);
    }
}
