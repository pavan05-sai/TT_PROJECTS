package com.tt.studentrecords.dto;

import com.tt.studentrecords.entity.*;
import com.tt.studentrecords.repository.*;
import com.tt.studentrecords.dto.*;
import com.tt.studentrecords.exception.*;
import com.tt.studentrecords.service.*;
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

public record StudentRequest(
        @NotBlank(message = "Name is required") @Size(max = 100, message = "Name must be at most 100 characters") String name,
        @NotBlank(message = "Roll number is required") @Size(max = 30, message = "Roll number must be at most 30 characters") String rollNumber,
        @NotBlank(message = "Branch is required") @Size(max = 50, message = "Branch must be at most 50 characters") String branch,
        @NotNull(message = "Marks are required") @Min(value = 0, message = "Marks must be between 0 and 100") @Max(value = 100, message = "Marks must be between 0 and 100") Integer marks) {
}
