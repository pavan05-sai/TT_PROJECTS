package com.tt.billingapp.controller;

import com.tt.billingapp.entity.*;
import com.tt.billingapp.repository.*;
import com.tt.billingapp.dto.*;
import com.tt.billingapp.exception.*;
import com.tt.billingapp.service.*;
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

@RestController
@RequestMapping("/api/bills")
public class BillController {

    private final BillingService service;

    public BillController(BillingService service) {
        this.service = service;
    }

    /** Preview a bill: item totals, subtotal, 10% discount above Rs. 1000 and final amount (not saved) */
    @PostMapping("/calculate")
    public BillResponse calculate(@Valid @RequestBody BillRequest request) {
        return service.calculate(request);
    }

    /** Generate and save the bill (returns the bill number for printing) */
    @PostMapping
    public ResponseEntity<BillResponse> generate(@Valid @RequestBody BillRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.generate(request));
    }

    /** List the 20 most recent saved bills */
    @GetMapping
    public List<BillResponse> recent() {
        return service.recent();
    }

    /** Get one saved bill */
    @GetMapping("/{id}")
    public BillResponse get(@PathVariable Long id) {
        return service.get(id);
    }
}
