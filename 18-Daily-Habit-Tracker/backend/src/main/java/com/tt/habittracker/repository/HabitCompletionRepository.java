package com.tt.habittracker.repository;

import com.tt.habittracker.entity.*;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.math.BigDecimal;
import java.time.*;
import java.util.*;

@Repository
public interface HabitCompletionRepository extends JpaRepository<HabitCompletion, Long> {

    List<HabitCompletion> findByCompletionDate(LocalDate date);

    Optional<HabitCompletion> findByHabitIdAndCompletionDate(Long habitId, LocalDate date);

    boolean existsByHabitIdAndCompletionDate(Long habitId, LocalDate date);

    long countByHabitId(Long habitId);

    void deleteByHabitId(Long habitId);
}
