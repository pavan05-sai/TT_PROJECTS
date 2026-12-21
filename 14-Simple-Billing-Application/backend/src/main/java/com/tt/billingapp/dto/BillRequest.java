package com.tt.billingapp.dto;

import com.tt.billingapp.entity.*;
import com.tt.billingapp.repository.*;
import com.tt.billingapp.dto.*;
import com.tt.billingapp.exception.*;
import com.tt.billingapp.service.*;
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

public record BillRequest(
        @NotBlank(message = "Customer name is required") @Size(max = 100, message = "Customer name must be at most 100 characters") String customerName,
        @NotEmpty(message = "Add at least one item to the bill") @Valid List<@Valid BillItemRequest> items) {
}
