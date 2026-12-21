package com.tt.travelexpense.dto;

import com.tt.travelexpense.entity.*;
import com.tt.travelexpense.repository.*;
import com.tt.travelexpense.dto.*;
import com.tt.travelexpense.exception.*;
import com.tt.travelexpense.service.*;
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

public record TripRequest(
        @NotBlank(message = "Destination is required") @Size(max = 120, message = "Destination must be at most 120 characters") String destination,
        @NotNull(message = "Number of days is required") @Min(value = 1, message = "Days must be greater than zero") @Max(value = 365, message = "Days cannot exceed 365") Integer days,
        @NotNull(message = "Number of travellers is required") @Min(value = 1, message = "Travellers must be greater than zero") @Max(value = 1000, message = "Travellers cannot exceed 1000") Integer travellers,
        @NotNull(message = "Travel expense is required") @DecimalMin(value = "0.00", message = "Travel expense cannot be negative") @Digits(integer = 10, fraction = 2, message = "Travel expense allows at most 2 decimal places") BigDecimal travelCost,
        @NotNull(message = "Accommodation expense is required") @DecimalMin(value = "0.00", message = "Accommodation expense cannot be negative") @Digits(integer = 10, fraction = 2, message = "Accommodation expense allows at most 2 decimal places") BigDecimal accommodationCost,
        @NotNull(message = "Food expense is required") @DecimalMin(value = "0.00", message = "Food expense cannot be negative") @Digits(integer = 10, fraction = 2, message = "Food expense allows at most 2 decimal places") BigDecimal foodCost) {
}
