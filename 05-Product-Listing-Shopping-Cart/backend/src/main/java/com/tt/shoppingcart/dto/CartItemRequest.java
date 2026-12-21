package com.tt.shoppingcart.dto;

import com.tt.shoppingcart.entity.*;
import com.tt.shoppingcart.repository.*;
import com.tt.shoppingcart.dto.*;
import com.tt.shoppingcart.exception.*;
import com.tt.shoppingcart.service.*;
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

public record CartItemRequest(
        @NotNull(message = "Product id is required") Long productId,
        @NotNull(message = "Quantity is required") @Min(value = 1, message = "Quantity must be at least 1") @Max(value = 100, message = "Quantity cannot exceed 100") Integer quantity) {
}
