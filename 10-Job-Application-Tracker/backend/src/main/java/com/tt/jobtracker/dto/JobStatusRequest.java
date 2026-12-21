package com.tt.jobtracker.dto;

import com.tt.jobtracker.entity.*;
import com.tt.jobtracker.repository.*;
import com.tt.jobtracker.dto.*;
import com.tt.jobtracker.exception.*;
import com.tt.jobtracker.service.*;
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

public record JobStatusRequest(@NotNull(message = "Status is required (APPLIED, INTERVIEW, SELECTED or REJECTED)") ApplicationStatus status) {
}
