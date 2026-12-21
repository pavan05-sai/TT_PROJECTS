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

public record ProductRequest(
        @NotBlank(message = "Product name is required") @Size(max = 120, message = "Name must be at most 120 characters") String name,
        @NotNull(message = "Price is required") @DecimalMin(value = "0.01", message = "Price must be greater than zero") @Digits(integer = 8, fraction = 2, message = "Price allows at most 2 decimal places") BigDecimal price) {
}
