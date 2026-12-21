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
public interface HabitRepository extends JpaRepository<Habit, Long> {

    boolean existsByNameIgnoreCase(String name);

    Optional<Habit> findByNameIgnoreCase(String name);

    List<Habit> findAllByOrderByNameAsc();
}
