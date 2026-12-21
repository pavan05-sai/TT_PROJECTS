package com.tt.taskmanager.service;

import com.tt.taskmanager.entity.*;
import com.tt.taskmanager.repository.*;
import com.tt.taskmanager.dto.*;
import com.tt.taskmanager.exception.*;
import com.tt.taskmanager.service.*;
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
public class TaskService {

    private final TaskRepository repository;

    public TaskService(TaskRepository repository) {
        this.repository = repository;
    }

    public List<TaskResponse> list(TaskStatus status) {
        List<Task> tasks = status == null ? repository.findAllByOrderByDueDateAscIdAsc()
                : repository.findByStatusOrderByDueDateAscIdAsc(status);
        return tasks.stream().map(this::toResponse).collect(Collectors.toList());
    }

    public TaskSummary summary() {
        long pending = repository.countByStatus(TaskStatus.PENDING);
        long completed = repository.countByStatus(TaskStatus.COMPLETED);
        long overdue = repository.countByStatusAndDueDateBefore(TaskStatus.PENDING, LocalDate.now());
        return new TaskSummary(pending + completed, pending, completed, overdue);
    }

    @Transactional
    public TaskResponse create(TaskRequest r) {
        Task t = new Task();
        t.setStatus(TaskStatus.PENDING);
        return toResponse(repository.save(apply(t, r)));
    }

    @Transactional
    public TaskResponse update(Long id, TaskRequest r) {
        return toResponse(repository.save(apply(find(id), r)));
    }

    @Transactional
    public TaskResponse changeStatus(Long id, TaskStatus status) {
        Task t = find(id);
        t.setStatus(status);
        return toResponse(repository.save(t));
    }

    @Transactional
    public void delete(Long id) {
        repository.delete(find(id));
    }

    private Task find(Long id) {
        return repository.findById(id).orElseThrow(() -> new NotFoundException("Task " + id + " not found"));
    }

    private Task apply(Task t, TaskRequest r) {
        t.setTitle(r.title().trim());
        t.setDescription(r.description() == null ? null : r.description().trim());
        t.setDueDate(r.dueDate());
        return t;
    }

    private TaskResponse toResponse(Task t) {
        boolean overdue = t.getStatus() == TaskStatus.PENDING && t.getDueDate() != null && t.getDueDate().isBefore(LocalDate.now());
        return new TaskResponse(t.getId(), t.getTitle(), t.getDescription(), t.getDueDate(), t.getStatus(), overdue);
    }
}
