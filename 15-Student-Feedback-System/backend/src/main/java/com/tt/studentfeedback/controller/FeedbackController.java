package com.tt.studentfeedback.controller;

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

@RestController
@RequestMapping("/api/feedback")
public class FeedbackController {

    private final FeedbackService service;

    public FeedbackController(FeedbackService service) {
        this.service = service;
    }

    /** List feedback (newest first); optional filter ?rating=1..5 */
    @GetMapping
    public List<Feedback> list(@RequestParam(required = false) Integer rating) {
        return service.list(rating);
    }

    /** Average rating, total feedback and number of feedback entries per star rating */
    @GetMapping("/summary")
    public FeedbackSummary summary() {
        return service.summary();
    }

    /** Submit feedback (student, course, whole-number rating 1-5, comments) */
    @PostMapping
    public ResponseEntity<Feedback> submit(@Valid @RequestBody FeedbackRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.submit(request));
    }

    /** Delete a feedback entry */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
