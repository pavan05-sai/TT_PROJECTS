package com.tt.studentfeedback.dto;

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

public record FeedbackRequest(
        @NotBlank(message = "Student name is required") @Size(max = 100, message = "Name must be at most 100 characters") String studentName,
        @NotBlank(message = "Course name is required") @Size(max = 120, message = "Course name must be at most 120 characters") String courseName,
        @NotNull(message = "Rating is required") @DecimalMin(value = "1", message = "Rating must be a whole number from 1 to 5") @DecimalMax(value = "5", message = "Rating must be a whole number from 1 to 5") @Digits(integer = 1, fraction = 0, message = "Rating must be a whole number from 1 to 5") BigDecimal rating,
        @Size(max = 1000, message = "Comments must be at most 1000 characters") String comments) {
}
