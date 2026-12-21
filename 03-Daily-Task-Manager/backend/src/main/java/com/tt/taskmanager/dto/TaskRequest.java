package com.tt.taskmanager.dto;

import com.tt.taskmanager.entity.*;
import com.tt.taskmanager.repository.*;
import com.tt.taskmanager.dto.*;
import com.tt.taskmanager.exception.*;
import com.tt.taskmanager.service.*;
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

public record TaskRequest(
        @NotBlank(message = "Task title is required") @Size(max = 150, message = "Title must be at most 150 characters") String title,
        @Size(max = 500, message = "Description must be at most 500 characters") String description,
        LocalDate dueDate) {
}
