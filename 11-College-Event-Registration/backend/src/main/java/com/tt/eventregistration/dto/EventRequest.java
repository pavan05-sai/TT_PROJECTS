package com.tt.eventregistration.dto;

import com.tt.eventregistration.entity.*;
import com.tt.eventregistration.repository.*;
import com.tt.eventregistration.dto.*;
import com.tt.eventregistration.exception.*;
import com.tt.eventregistration.service.*;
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

public record EventRequest(
        @NotBlank(message = "Event name is required") @Size(max = 150, message = "Event name must be at most 150 characters") String name,
        @NotNull(message = "Event date is required") LocalDate eventDate,
        @NotBlank(message = "Venue is required") @Size(max = 150, message = "Venue must be at most 150 characters") String venue,
        @Size(max = 500, message = "Description must be at most 500 characters") String description) {
}
