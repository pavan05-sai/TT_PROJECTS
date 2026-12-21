package com.tt.jobtracker.dto;

import com.tt.jobtracker.entity.*;
import com.tt.jobtracker.repository.*;
import com.tt.jobtracker.dto.*;
import com.tt.jobtracker.exception.*;
import com.tt.jobtracker.service.*;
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

public record JobRequest(
        @NotBlank(message = "Company name is required") @Size(max = 120, message = "Company name must be at most 120 characters") String companyName,
        @NotBlank(message = "Job role is required") @Size(max = 120, message = "Job role must be at most 120 characters") String jobRole,
        @NotNull(message = "Application date is required") @PastOrPresent(message = "Application date cannot be in the future") LocalDate applicationDate,
        ApplicationStatus status) {
}
