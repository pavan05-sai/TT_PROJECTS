package com.tt.onlinequiz.dto;

import com.tt.onlinequiz.entity.*;
import com.tt.onlinequiz.repository.*;
import com.tt.onlinequiz.dto.*;
import com.tt.onlinequiz.exception.*;
import com.tt.onlinequiz.service.*;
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

public record AnswerRequest(
        @NotNull(message = "Question id is required") Long questionId,
        @Min(value = 0, message = "Selected option must be 0-3") @Max(value = 3, message = "Selected option must be 0-3") Integer selectedIndex) {
}
