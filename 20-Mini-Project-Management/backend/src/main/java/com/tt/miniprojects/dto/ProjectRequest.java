package com.tt.miniprojects.dto;

import com.tt.miniprojects.entity.*;
import com.tt.miniprojects.repository.*;
import com.tt.miniprojects.dto.*;
import com.tt.miniprojects.exception.*;
import com.tt.miniprojects.service.*;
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

public record ProjectRequest(
        @NotBlank(message = "Project name is required") @Size(max = 150, message = "Project name must be at most 150 characters") String name,
        @Size(max = 1000, message = "Description must be at most 1000 characters") String description,
        @NotNull(message = "Start date is required") LocalDate startDate,
        @NotNull(message = "Deadline is required") LocalDate deadline,
        ProjectStatus status) {
}
