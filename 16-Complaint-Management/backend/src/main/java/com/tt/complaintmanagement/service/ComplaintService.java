package com.tt.complaintmanagement.service;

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

@Service
public class ComplaintService {

    private final ComplaintRepository repository;

    public ComplaintService(ComplaintRepository repository) {
        this.repository = repository;
    }

    public List<Complaint> list(ComplaintStatus status) {
        return status == null ? repository.findAllByOrderByCreatedAtDesc()
                : repository.findByStatusOrderByCreatedAtDesc(status);
    }

    public Complaint track(String code) {
        return repository.findByComplaintCodeIgnoreCase(code.trim())
                .orElseThrow(() -> new NotFoundException("No complaint found with ID " + code.trim()));
    }

    public ComplaintSummary summary() {
        long open = repository.countByStatus(ComplaintStatus.OPEN);
        long progress = repository.countByStatus(ComplaintStatus.IN_PROGRESS);
        long resolved = repository.countByStatus(ComplaintStatus.RESOLVED);
        return new ComplaintSummary(open + progress + resolved, open, progress, resolved);
    }

    /** Status always starts as OPEN; the unique complaint ID (CMP-00001 ...) is generated here from the database id. */
    @Transactional
    public Complaint submit(ComplaintRequest r) {
        Complaint c = new Complaint();
        c.setTitle(r.title().trim());
        c.setDescription(r.description().trim());
        c.setCategory(r.category());
        c.setStatus(ComplaintStatus.OPEN);
        c.setCreatedAt(LocalDateTime.now());
        Complaint saved = repository.save(c);
        saved.setComplaintCode(String.format("CMP-%05d", saved.getId()));
        return repository.save(saved);
    }

    @Transactional
    public Complaint changeStatus(Long id, ComplaintStatus status) {
        Complaint c = repository.findById(id).orElseThrow(() -> new NotFoundException("Complaint " + id + " not found"));
        if (c.getStatus() == status) {
            throw new ConflictException("Complaint " + c.getComplaintCode() + " is already " + status.name().replace('_', ' ').toLowerCase());
        }
        c.setStatus(status);
        c.setResolvedAt(status == ComplaintStatus.RESOLVED ? LocalDateTime.now() : null);
        return repository.save(c);
    }
}
