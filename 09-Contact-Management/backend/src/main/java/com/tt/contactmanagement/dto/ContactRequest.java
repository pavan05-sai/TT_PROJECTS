package com.tt.contactmanagement.dto;

import com.tt.contactmanagement.entity.*;
import com.tt.contactmanagement.repository.*;
import com.tt.contactmanagement.dto.*;
import com.tt.contactmanagement.exception.*;
import com.tt.contactmanagement.service.*;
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

public record ContactRequest(
        @NotBlank(message = "Name is required") @Size(max = 100, message = "Name must be at most 100 characters") String name,
        @NotBlank(message = "Phone number is required") @Pattern(regexp = "^[+]?[0-9][0-9 -]{6,14}$", message = "Enter a valid phone number (7-15 digits, optional +)") String phone,
        @NotBlank(message = "Email is required") @Size(max = 150, message = "Email must be at most 150 characters") @Pattern(regexp = "^[^@\\s]+@[^@\\s]+\\.[^@\\s]{2,}$", message = "Enter a valid email address") String email) {
}
