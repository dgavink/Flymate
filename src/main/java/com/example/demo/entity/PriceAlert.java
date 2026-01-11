package com.example.demo.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDateTime;
import java.time.LocalDate;

@Entity
@Table(name = "price_alerts")
public class PriceAlert {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private Long id;

    @NotNull
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User user;

    @Column(name = "origin")
    private String origin;

    @Column(name = "destination")
    private String destination;

    @Column(name = "departure_date")
    private LocalDate departureDate;

    @Column(name = "return_date")
    private LocalDate returnDate;

    @Column(name = "target_price")
    private Double targetPrice;

    @Column(name = "current_price")
    private Double currentPrice;

    @Column(name = "lowest_price_found")
    private Double lowestPriceFound;

    @NotNull
    @Column(name = "active")
    private Boolean active = true;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @Column(name = "last_checked")
    private LocalDateTime lastChecked;

    @Column(name = "alert_frequency")
    private Integer alertFrequency = 24; // hours

    @Enumerated(EnumType.STRING)
    @Column(name = "trip_type")
    private TripType tripType;

    @Column(name = "passenger_count")
    private Integer passengerCount = 1;

    @Enumerated(EnumType.STRING)
    @Column(name = "cabin_class")
    private MultiCityTrip.CabinClass cabinClass;

    public enum TripType {
        ONE_WAY, ROUND_TRIP, MULTI_CITY
    }

    public PriceAlert() {
        this.createdAt = LocalDateTime.now();
        this.active = true;
    }

    public PriceAlert(User user, String origin, String destination, LocalDate departureDate, 
                     Double targetPrice, TripType tripType) {
        this();
        this.user = user;
        this.origin = origin;
        this.destination = destination;
        this.departureDate = departureDate;
        this.targetPrice = targetPrice;
        this.tripType = tripType;
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }

    public String getOrigin() { return origin; }
    public void setOrigin(String origin) { this.origin = origin; }

    public String getDestination() { return destination; }
    public void setDestination(String destination) { this.destination = destination; }

    public LocalDate getDepartureDate() { return departureDate; }
    public void setDepartureDate(LocalDate departureDate) { this.departureDate = departureDate; }

    public LocalDate getReturnDate() { return returnDate; }
    public void setReturnDate(LocalDate returnDate) { this.returnDate = returnDate; }

    public Double getTargetPrice() { return targetPrice; }
    public void setTargetPrice(Double targetPrice) { this.targetPrice = targetPrice; }

    public Double getCurrentPrice() { return currentPrice; }
    public void setCurrentPrice(Double currentPrice) { this.currentPrice = currentPrice; }

    public Double getLowestPriceFound() { return lowestPriceFound; }
    public void setLowestPriceFound(Double lowestPriceFound) { this.lowestPriceFound = lowestPriceFound; }

    public Boolean getActive() { return active; }
    public void setActive(Boolean active) { this.active = active; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getLastChecked() { return lastChecked; }
    public void setLastChecked(LocalDateTime lastChecked) { this.lastChecked = lastChecked; }

    public Integer getAlertFrequency() { return alertFrequency; }
    public void setAlertFrequency(Integer alertFrequency) { this.alertFrequency = alertFrequency; }

    public TripType getTripType() { return tripType; }
    public void setTripType(TripType tripType) { this.tripType = tripType; }

    public Integer getPassengerCount() { return passengerCount; }
    public void setPassengerCount(Integer passengerCount) { this.passengerCount = passengerCount; }

    public MultiCityTrip.CabinClass getCabinClass() { return cabinClass; }
    public void setCabinClass(MultiCityTrip.CabinClass cabinClass) { this.cabinClass = cabinClass; }
}