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

public record BillItemRequest(
        @NotNull(message = "Product is required") Long productId,
        @NotNull(message = "Quantity is required") @Min(value = 1, message = "Quantity must be at least 1") @Max(value = 1000, message = "Quantity cannot exceed 1000") Integer quantity) {
}
