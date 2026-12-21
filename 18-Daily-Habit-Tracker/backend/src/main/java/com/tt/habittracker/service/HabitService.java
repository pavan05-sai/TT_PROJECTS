package com.tt.habittracker.service;

import com.tt.habittracker.entity.*;
import com.tt.habittracker.repository.*;
import com.tt.habittracker.dto.*;
import com.tt.habittracker.exception.*;
import com.tt.habittracker.service.*;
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
public class HabitService {

    private final HabitRepository habits;
    private final HabitCompletionRepository completions;

    public HabitService(HabitRepository habits, HabitCompletionRepository completions) {
        this.habits = habits;
        this.completions = completions;
    }

    public List<Habit> list() {
        return habits.findAllByOrderByNameAsc();
    }

    @Transactional
    public Habit create(HabitRequest r) {
        String name = r.name().trim();
        if (habits.existsByNameIgnoreCase(name)) {
            throw new ConflictException("Habit \"" + name + "\" already exists");
        }
        Habit h = new Habit();
        h.setName(name);
        return habits.save(h);
    }

    @Transactional
    public Habit rename(Long id, HabitRequest r) {
        Habit h = find(id);
        String name = r.name().trim();
        habits.findByNameIgnoreCase(name).ifPresent(other -> {
            if (!other.getId().equals(id)) {
                throw new ConflictException("Habit \"" + name + "\" already exists");
            }
        });
        h.setName(name);
        return habits.save(h);
    }

    /** Deleting a habit also deletes its completion records. */
    @Transactional
    public void delete(Long id) {
        Habit h = find(id);
        completions.deleteByHabitId(id);
        habits.delete(h);
    }

    /** Completed and pending habits for one date. */
    @Transactional(readOnly = true)
    public DayOverview overview(LocalDate date) {
        Set<Long> done = completions.findByCompletionDate(date).stream()
                .map(c -> c.getHabit().getId()).collect(Collectors.toSet());
        List<HabitStatus> rows = new ArrayList<>();
        for (Habit h : habits.findAllByOrderByNameAsc()) {
            rows.add(new HabitStatus(h.getId(), h.getName(), done.contains(h.getId()), completions.countByHabitId(h.getId())));
        }
        long completed = rows.stream().filter(HabitStatus::completed).count();
        return new DayOverview(date, rows.size(), completed, rows.size() - completed, rows);
    }

    /** A habit can be completed only once per date; future dates are not allowed. */
    @Transactional
    public HabitStatus complete(Long habitId, LocalDate date) {
        Habit h = find(habitId);
        if (date.isAfter(LocalDate.now())) {
            throw new BadRequestException("A habit cannot be completed for a future date");
        }
        if (completions.existsByHabitIdAndCompletionDate(habitId, date)) {
            throw new ConflictException("\"" + h.getName() + "\" is already completed on " + date);
        }
        HabitCompletion c = new HabitCompletion();
        c.setHabit(h);
        c.setCompletionDate(date);
        completions.save(c);
        return new HabitStatus(h.getId(), h.getName(), true, completions.countByHabitId(habitId));
    }

    @Transactional
    public HabitStatus undo(Long habitId, LocalDate date) {
        Habit h = find(habitId);
        HabitCompletion c = completions.findByHabitIdAndCompletionDate(habitId, date)
                .orElseThrow(() -> new NotFoundException("\"" + h.getName() + "\" was not completed on " + date));
        completions.delete(c);
        return new HabitStatus(h.getId(), h.getName(), false, completions.countByHabitId(habitId));
    }

    private Habit find(Long id) {
        return habits.findById(id).orElseThrow(() -> new NotFoundException("Habit " + id + " not found"));
    }
}
