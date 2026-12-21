package com.tt.trainingbatch.dto;

import com.tt.trainingbatch.entity.*;
import com.tt.trainingbatch.repository.*;
import com.tt.trainingbatch.dto.*;
import com.tt.trainingbatch.exception.*;
import com.tt.trainingbatch.service.*;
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

public record StudentRequest(
        @NotBlank(message = "Student name is required") @Size(max = 100, message = "Name must be at most 100 characters") String name,
        @NotBlank(message = "Roll number is required") @Size(max = 30, message = "Roll number must be at most 30 characters") String rollNumber) {
}
