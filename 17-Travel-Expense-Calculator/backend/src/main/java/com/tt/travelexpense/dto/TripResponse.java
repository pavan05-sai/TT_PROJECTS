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

public record TripResponse(Long id, String destination, Integer days, Integer travellers,
                           BigDecimal travelCost, BigDecimal accommodationCost, BigDecimal foodCost,
                           BigDecimal totalCost, BigDecimal costPerTraveller, BigDecimal costPerDay, LocalDateTime savedAt) {
}
