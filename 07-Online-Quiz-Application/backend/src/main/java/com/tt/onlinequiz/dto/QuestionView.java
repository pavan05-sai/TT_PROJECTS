package com.tt.onlinequiz.dto;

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

/** What the student sees: the question and its options - never the correct answer. */
public record QuestionView(Long id, String text, List<String> options) {
}
