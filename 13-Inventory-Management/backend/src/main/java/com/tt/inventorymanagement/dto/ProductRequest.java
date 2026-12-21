package com.tt.inventorymanagement.dto;

import com.tt.inventorymanagement.entity.*;
import com.tt.inventorymanagement.repository.*;
import com.tt.inventorymanagement.dto.*;
import com.tt.inventorymanagement.exception.*;
import com.tt.inventorymanagement.service.*;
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

public record ProductRequest(
        @NotBlank(message = "Product ID is required") @Size(max = 30, message = "Product ID must be at most 30 characters") String productId,
        @NotBlank(message = "Product name is required") @Size(max = 120, message = "Name must be at most 120 characters") String name,
        @NotNull(message = "Price is required") @DecimalMin(value = "0.00", message = "Price cannot be negative") @Digits(integer = 8, fraction = 2, message = "Price allows at most 2 decimal places") BigDecimal price,
        @NotNull(message = "Quantity is required") @Min(value = 0, message = "Quantity cannot be negative") @Max(value = 1000000, message = "Quantity is too large") Integer quantity) {
}
