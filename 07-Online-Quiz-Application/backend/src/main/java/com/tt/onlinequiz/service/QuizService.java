package com.tt.onlinequiz.service;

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

@Service
public class QuizService {

    private final QuestionRepository questions;
    private final QuizAttemptRepository attempts;

    public QuizService(QuestionRepository questions, QuizAttemptRepository attempts) {
        this.questions = questions;
        this.attempts = attempts;
    }

    public List<QuestionView> getQuestions() {
        return questions.findAllByOrderByIdAsc().stream()
                .map(q -> new QuestionView(q.getId(), q.getQuestionText(), options(q)))
                .collect(Collectors.toList());
    }

    /** Scores the quiz on the server; correct answers are only returned in this response. */
    @Transactional
    public QuizResult submit(SubmitRequest request) {
        Map<Long, Integer> chosen = new HashMap<>();
        for (AnswerRequest a : request.answers()) {
            if (a.selectedIndex() != null) {
                chosen.put(a.questionId(), a.selectedIndex());
            }
        }
        List<Question> all = questions.findAllByOrderByIdAsc();
        if (all.isEmpty()) {
            throw new BadRequestException("The quiz has no questions");
        }
        int score = 0;
        List<QuestionResult> results = new ArrayList<>();
        for (Question q : all) {
            Integer sel = chosen.get(q.getId());
            boolean correct = sel != null && sel.equals(q.getCorrectIndex());
            if (correct) {
                score++;
            }
            results.add(new QuestionResult(q.getId(), q.getQuestionText(), options(q), sel, q.getCorrectIndex(), correct));
        }
        String name = request.studentName() == null || request.studentName().isBlank() ? "Anonymous" : request.studentName().trim();
        QuizAttempt attempt = new QuizAttempt();
        attempt.setStudentName(name);
        attempt.setScore(score);
        attempt.setTotalQuestions(all.size());
        attempt.setAttemptedAt(LocalDateTime.now());
        attempts.save(attempt);
        double pct = Math.round(score * 10000.0 / all.size()) / 100.0;
        return new QuizResult(name, score, all.size(), pct, results);
    }

    public List<QuizAttempt> recentAttempts() {
        return attempts.findTop10ByOrderByAttemptedAtDesc();
    }

    private List<String> options(Question q) {
        return List.of(q.getOptionA(), q.getOptionB(), q.getOptionC(), q.getOptionD());
    }
}
