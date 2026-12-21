package com.tt.travelexpense.service;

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

@Service
public class TripService {

    private final TripRepository repository;

    public TripService(TripRepository repository) {
        this.repository = repository;
    }

    /** Calculation only (nothing saved): total = travel + accommodation + food; per traveller = total / travellers. */
    public TripResponse calculate(TripRequest r) {
        Trip t = apply(new Trip(), r);
        t.setSavedAt(LocalDateTime.now());
        return toResponse(t);
    }

    public List<TripResponse> list() {
        return repository.findAllByOrderBySavedAtDesc().stream().map(this::toResponse).collect(Collectors.toList());
    }

    @Transactional
    public TripResponse save(TripRequest r) {
        Trip t = apply(new Trip(), r);
        t.setSavedAt(LocalDateTime.now());
        return toResponse(repository.save(t));
    }

    @Transactional
    public void delete(Long id) {
        Trip t = repository.findById(id).orElseThrow(() -> new NotFoundException("Trip " + id + " not found"));
        repository.delete(t);
    }

    private Trip apply(Trip t, TripRequest r) {
        t.setDestination(r.destination().trim());
        t.setDays(r.days());
        t.setTravellers(r.travellers());
        t.setTravelCost(r.travelCost());
        t.setAccommodationCost(r.accommodationCost());
        t.setFoodCost(r.foodCost());
        return t;
    }

    private TripResponse toResponse(Trip t) {
        BigDecimal total = t.getTravelCost().add(t.getAccommodationCost()).add(t.getFoodCost());
        BigDecimal perTraveller = total.divide(BigDecimal.valueOf(t.getTravellers()), 2, RoundingMode.HALF_UP);
        BigDecimal perDay = total.divide(BigDecimal.valueOf(t.getDays()), 2, RoundingMode.HALF_UP);
        return new TripResponse(t.getId(), t.getDestination(), t.getDays(), t.getTravellers(), t.getTravelCost(),
                t.getAccommodationCost(), t.getFoodCost(), total, perTraveller, perDay, t.getSavedAt());
    }
}
