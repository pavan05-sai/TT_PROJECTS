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

public record ParticipantRequest(
        @NotBlank(message = "Participant name is required") @Size(max = 100, message = "Name must be at most 100 characters") String participantName,
        @NotBlank(message = "Email is required") @Size(max = 150, message = "Email must be at most 150 characters")
        @Pattern(regexp = "^[^@\\s]+@[^@\\s]+\\.[^@\\s]{2,}$", message = "Enter a valid email address") String email) {
}
