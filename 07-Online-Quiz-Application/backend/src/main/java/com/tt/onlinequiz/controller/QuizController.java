package com.tt.onlinequiz.controller;

import com.tt.onlinequiz.entity.*;
import com.tt.onlinequiz.repository.*;
import com.tt.onlinequiz.dto.*;
import com.tt.onlinequiz.exception.*;
import com.tt.onlinequiz.service.*;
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
@RequestMapping("/api/quiz")
public class QuizController {

    private final QuizService service;

    public QuizController(QuizService service) {
        this.service = service;
    }

    /** Get all quiz questions with their options (correct answers are NOT included) */
    @GetMapping("/questions")
    public List<QuestionView> questions() {
        return service.getQuestions();
    }

    /** Submit answers [{questionId, selectedIndex}]; the backend returns score and the correct answers */
    @PostMapping("/submit")
    public QuizResult submit(@Valid @RequestBody SubmitRequest request) {
        return service.submit(request);
    }

    /** Last 10 quiz attempts (name, score, time) */
    @GetMapping("/attempts")
    public List<QuizAttempt> attempts() {
        return service.recentAttempts();
    }
}
