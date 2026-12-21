package com.tt.miniprojects.service;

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

@Service
public class ProjectService {

    private final StudentProjectRepository repository;

    public ProjectService(StudentProjectRepository repository) {
        this.repository = repository;
    }

    public List<ProjectResponse> list(ProjectStatus status) {
        List<StudentProject> list = status == null ? repository.findAllByOrderByDeadlineAscIdAsc()
                : repository.findByStatusOrderByDeadlineAscIdAsc(status);
        return list.stream().map(this::toResponse).collect(Collectors.toList());
    }

    public ProjectSummary summary() {
        long a = repository.countByStatus(ProjectStatus.NOT_STARTED);
        long b = repository.countByStatus(ProjectStatus.IN_PROGRESS);
        long c = repository.countByStatus(ProjectStatus.COMPLETED);
        return new ProjectSummary(a + b + c, a, b, c);
    }

    @Transactional
    public ProjectResponse create(ProjectRequest r) {
        checkDates(r);
        StudentProject p = new StudentProject();
        p.setStatus(r.status() == null ? ProjectStatus.NOT_STARTED : r.status());
        return toResponse(repository.save(apply(p, r)));
    }

    @Transactional
    public ProjectResponse update(Long id, ProjectRequest r) {
        checkDates(r);
        StudentProject p = find(id);
        if (r.status() != null) {
            p.setStatus(r.status());
        }
        return toResponse(repository.save(apply(p, r)));
    }

    @Transactional
    public ProjectResponse changeStatus(Long id, ProjectStatus status) {
        StudentProject p = find(id);
        p.setStatus(status);
        return toResponse(repository.save(p));
    }

    @Transactional
    public void delete(Long id) {
        repository.delete(find(id));
    }

    private StudentProject find(Long id) {
        return repository.findById(id).orElseThrow(() -> new NotFoundException("Project " + id + " not found"));
    }

    private void checkDates(ProjectRequest r) {
        if (r.deadline().isBefore(r.startDate())) {
            throw new BadRequestException("Deadline cannot be before the start date");
        }
    }

    private StudentProject apply(StudentProject p, ProjectRequest r) {
        p.setName(r.name().trim());
        p.setDescription(r.description() == null || r.description().isBlank() ? null : r.description().trim());
        p.setStartDate(r.startDate());
        p.setDeadline(r.deadline());
        return p;
    }

    private ProjectResponse toResponse(StudentProject p) {
        long daysLeft = java.time.temporal.ChronoUnit.DAYS.between(LocalDate.now(), p.getDeadline());
        boolean overdue = p.getStatus() != ProjectStatus.COMPLETED && daysLeft < 0;
        return new ProjectResponse(p.getId(), p.getName(), p.getDescription(), p.getStartDate(), p.getDeadline(),
                p.getStatus(), daysLeft, overdue);
    }
}
