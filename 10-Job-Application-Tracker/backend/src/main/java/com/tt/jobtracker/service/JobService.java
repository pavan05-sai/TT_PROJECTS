package com.tt.jobtracker.service;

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

@Service
public class JobService {

    private final JobApplicationRepository repository;

    public JobService(JobApplicationRepository repository) {
        this.repository = repository;
    }

    public List<JobApplication> list(ApplicationStatus status) {
        return status == null ? repository.findAllByOrderByApplicationDateDescIdDesc()
                : repository.findByStatusOrderByApplicationDateDescIdDesc(status);
    }

    /** total = all applications recorded; matching = applications for the selected status filter (or all). */
    public JobSummary summary(ApplicationStatus status) {
        Map<String, Long> byStatus = new LinkedHashMap<>();
        for (ApplicationStatus s : ApplicationStatus.values()) {
            byStatus.put(s.name(), repository.countByStatus(s));
        }
        long total = repository.count();
        long matching = status == null ? total : byStatus.get(status.name());
        return new JobSummary(total, matching, byStatus);
    }

    @Transactional
    public JobApplication create(JobRequest r) {
        JobApplication j = new JobApplication();
        j.setStatus(r.status() == null ? ApplicationStatus.APPLIED : r.status());
        return repository.save(apply(j, r));
    }

    @Transactional
    public JobApplication update(Long id, JobRequest r) {
        JobApplication j = find(id);
        if (r.status() != null) {
            j.setStatus(r.status());
        }
        return repository.save(apply(j, r));
    }

    @Transactional
    public JobApplication changeStatus(Long id, ApplicationStatus status) {
        JobApplication j = find(id);
        j.setStatus(status);
        return repository.save(j);
    }

    @Transactional
    public void delete(Long id) {
        repository.delete(find(id));
    }

    private JobApplication find(Long id) {
        return repository.findById(id).orElseThrow(() -> new NotFoundException("Application " + id + " not found"));
    }

    private JobApplication apply(JobApplication j, JobRequest r) {
        j.setCompanyName(r.companyName().trim());
        j.setJobRole(r.jobRole().trim());
        j.setApplicationDate(r.applicationDate());
        return j;
    }
}
