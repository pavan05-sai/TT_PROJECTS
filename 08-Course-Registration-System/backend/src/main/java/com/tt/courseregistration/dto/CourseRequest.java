package com.tt.courseregistration.dto;

import com.tt.courseregistration.entity.*;
import com.tt.courseregistration.repository.*;
import com.tt.courseregistration.dto.*;
import com.tt.courseregistration.exception.*;
import com.tt.courseregistration.service.*;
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

public record CourseRequest(
        @NotBlank(message = "Course name is required") @Size(max = 120, message = "Course name must be at most 120 characters") String name,
        @NotNull(message = "Duration is required") @Min(value = 1, message = "Duration must be at least 1 week") @Max(value = 260, message = "Duration cannot exceed 260 weeks") Integer durationWeeks) {
}
