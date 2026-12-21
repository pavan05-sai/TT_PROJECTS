package com.tt.onlinequiz.config;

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
import org.springframework.stereotype.Component;
import org.springframework.boot.CommandLineRunner;
/** Inserts the quiz questions the first time the application starts with an empty table. */
@Component
public class DataSeeder implements CommandLineRunner {

    private final QuestionRepository repository;

    public DataSeeder(QuestionRepository repository) {
        this.repository = repository;
    }

    @Override
    public void run(String... args) {
        if (repository.count() > 0) {
            return;
        }
        add("Which keyword is used to inherit a class in Java?", "implements", "extends", "inherits", "super", 1);
        add("Which annotation marks a class as a REST controller in Spring Boot?", "@Controller", "@Service", "@RestController", "@Repository", 2);
        add("What does JPA stand for?", "Java Persistence API", "Java Programming Annotation", "Java Process Architecture", "Java Page Application", 0);
        add("Which HTTP method is normally used to update an existing resource?", "GET", "POST", "DELETE", "PUT", 3);
        add("Which React hook is used to store component state?", "useEffect", "useState", "useRef", "useMemo", 1);
        add("What is the default port of the embedded Tomcat server in Spring Boot?", "3000", "5173", "8080", "3306", 2);
        add("Which SQL keyword removes duplicate rows from a result?", "DISTINCT", "UNIQUE", "GROUPED", "DIFFERENT", 0);
        add("Which tool is used in this project to run and bundle the React app?", "Maven", "Vite", "Gradle", "Tomcat", 1);
    }

    private void add(String text, String a, String b, String c, String d, int correct) {
        Question q = new Question();
        q.setQuestionText(text);
        q.setOptionA(a);
        q.setOptionB(b);
        q.setOptionC(c);
        q.setOptionD(d);
        q.setCorrectIndex(correct);
        repository.save(q);
    }
}
