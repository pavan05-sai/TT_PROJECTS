package com.tt.studentfeedback.service;

import com.tt.studentfeedback.entity.*;
import com.tt.studentfeedback.repository.*;
import com.tt.studentfeedback.dto.*;
import com.tt.studentfeedback.exception.*;
import com.tt.studentfeedback.service.*;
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
public class FeedbackService {

    private final FeedbackRepository repository;

    public FeedbackService(FeedbackRepository repository) {
        this.repository = repository;
    }

    public List<Feedback> list(Integer rating) {
        if (rating == null) {
            return repository.findAllByOrderBySubmittedAtDesc();
        }
        if (rating < 1 || rating > 5) {
            throw new BadRequestException("Rating filter must be between 1 and 5");
        }
        return repository.findByRatingOrderBySubmittedAtDesc(rating);
    }

    /** The average is computed from the saved feedback rows (SQL AVG), rounded to 2 decimals. */
    public FeedbackSummary summary() {
        Double avg = repository.averageRating();
        Map<Integer, Long> distribution = new LinkedHashMap<>();
        for (int star = 5; star >= 1; star--) {
            distribution.put(star, repository.countByRating(star));
        }
        double rounded = avg == null ? 0.0 : Math.round(avg * 100.0) / 100.0;
        return new FeedbackSummary(repository.count(), rounded, distribution);
    }

    @Transactional
    public Feedback submit(FeedbackRequest r) {
        Feedback f = new Feedback();
        f.setStudentName(r.studentName().trim());
        f.setCourseName(r.courseName().trim());
        f.setRating(r.rating().intValueExact());
        f.setComments(r.comments() == null || r.comments().isBlank() ? null : r.comments().trim());
        f.setSubmittedAt(LocalDateTime.now());
        return repository.save(f);
    }

    @Transactional
    public void delete(Long id) {
        Feedback f = repository.findById(id).orElseThrow(() -> new NotFoundException("Feedback " + id + " not found"));
        repository.delete(f);
    }
}
