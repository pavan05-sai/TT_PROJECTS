package com.tt.travelexpense.entity;

import com.fasterxml.jackson.annotation.*;
import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.*;
import java.util.*;

@Entity
@Table(name = "trips")
public class Trip {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 120)
    private String destination;

    @Column(nullable = false)
    private Integer days;

    @Column(nullable = false)
    private Integer travellers;

    @Column(nullable = false, precision = 12, scale = 2)
    private BigDecimal travelCost;

    @Column(nullable = false, precision = 12, scale = 2)
    private BigDecimal accommodationCost;

    @Column(nullable = false, precision = 12, scale = 2)
    private BigDecimal foodCost;

    @Column(nullable = false)
    private LocalDateTime savedAt;

    public Trip() {
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getDestination() { return destination; }
    public void setDestination(String destination) { this.destination = destination; }
    public Integer getDays() { return days; }
    public void setDays(Integer days) { this.days = days; }
    public Integer getTravellers() { return travellers; }
    public void setTravellers(Integer travellers) { this.travellers = travellers; }
    public BigDecimal getTravelCost() { return travelCost; }
    public void setTravelCost(BigDecimal travelCost) { this.travelCost = travelCost; }
    public BigDecimal getAccommodationCost() { return accommodationCost; }
    public void setAccommodationCost(BigDecimal accommodationCost) { this.accommodationCost = accommodationCost; }
    public BigDecimal getFoodCost() { return foodCost; }
    public void setFoodCost(BigDecimal foodCost) { this.foodCost = foodCost; }
    public LocalDateTime getSavedAt() { return savedAt; }
    public void setSavedAt(LocalDateTime savedAt) { this.savedAt = savedAt; }
}
