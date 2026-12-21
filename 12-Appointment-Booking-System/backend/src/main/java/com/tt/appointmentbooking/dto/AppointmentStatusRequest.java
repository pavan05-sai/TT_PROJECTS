package com.tt.appointmentbooking.dto;

import com.tt.appointmentbooking.entity.*;
import com.tt.appointmentbooking.repository.*;
import com.tt.appointmentbooking.dto.*;
import com.tt.appointmentbooking.exception.*;
import com.tt.appointmentbooking.service.*;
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

public record AppointmentStatusRequest(@NotNull(message = "Status is required (BOOKED, COMPLETED or CANCELLED)") AppointmentStatus status) {
}
