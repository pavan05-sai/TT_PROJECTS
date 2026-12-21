package com.tt.travelexpense.controller;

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

@RestController
@RequestMapping("/api/trips")
public class TripController {

    private final TripService service;

    public TripController(TripService service) {
        this.service = service;
    }

    /** List saved trips with total cost and cost per traveller (newest first) */
    @GetMapping
    public List<TripResponse> list() {
        return service.list();
    }

    /** Calculate total and per-traveller cost without saving */
    @PostMapping("/calculate")
    public TripResponse calculate(@Valid @RequestBody TripRequest request) {
        return service.calculate(request);
    }

    /** Save a trip and return its calculated totals */
    @PostMapping
    public ResponseEntity<TripResponse> save(@Valid @RequestBody TripRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.save(request));
    }

    /** Delete a saved trip */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
