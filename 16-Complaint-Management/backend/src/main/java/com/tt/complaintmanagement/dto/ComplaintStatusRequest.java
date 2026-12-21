package com.tt.complaintmanagement.dto;

import com.tt.complaintmanagement.entity.*;
import com.tt.complaintmanagement.repository.*;
import com.tt.complaintmanagement.dto.*;
import com.tt.complaintmanagement.exception.*;
import com.tt.complaintmanagement.service.*;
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

public record ComplaintStatusRequest(@NotNull(message = "Status is required (OPEN, IN_PROGRESS or RESOLVED)") ComplaintStatus status) {
}
