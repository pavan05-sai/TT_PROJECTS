package com.tt.taskmanager.repository;

import com.tt.taskmanager.entity.*;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.math.BigDecimal;
import java.time.*;
import java.util.*;

@Repository
public interface TaskRepository extends JpaRepository<Task, Long> {

    List<Task> findAllByOrderByDueDateAscIdAsc();

    List<Task> findByStatusOrderByDueDateAscIdAsc(TaskStatus status);

    long countByStatus(TaskStatus status);

    long countByStatusAndDueDateBefore(TaskStatus status, LocalDate date);
}
