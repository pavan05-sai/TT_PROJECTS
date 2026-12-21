package com.tt.habittracker.dto;

import com.tt.habittracker.entity.*;
import com.tt.habittracker.repository.*;
import com.tt.habittracker.dto.*;
import com.tt.habittracker.exception.*;
import com.tt.habittracker.service.*;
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

public record HabitRequest(
        @NotBlank(message = "Habit name is required") @Size(max = 100, message = "Habit name must be at most 100 characters") String name) {
}
