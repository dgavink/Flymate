package com.example.demo.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "multi_city_trips")
public class MultiCityTrip {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private Long id;

    @NotNull
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User user;

    @Column(name = "trip_reference", unique = true)
    private String tripReference;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @Enumerated(EnumType.STRING)
    @Column(name = "status")
    private TripStatus status;

    @Column(name = "total_price")
    private Double totalPrice;

    @OneToMany(mappedBy = "multiCityTrip", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<TripSegment> segments;

    @Column(name = "passenger_count")
    private Integer passengerCount;

    @Enumerated(EnumType.STRING)
    @Column(name = "cabin_class")
    private CabinClass cabinClass;

    public enum TripStatus {
        DRAFT, CONFIRMED, CANCELLED, COMPLETED
    }

    public enum CabinClass {
        ECONOMY, PREMIUM_ECONOMY, BUSINESS, FIRST
    }

    public MultiCityTrip() {
        this.createdAt = LocalDateTime.now();
        this.status = TripStatus.DRAFT;
    }

    public MultiCityTrip(User user, String tripReference, Integer passengerCount, CabinClass cabinClass) {
        this();
        this.user = user;
        this.tripReference = tripReference;
        this.passengerCount = passengerCount;
        this.cabinClass = cabinClass;
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }

    public String getTripReference() { return tripReference; }
    public void setTripReference(String tripReference) { this.tripReference = tripReference; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public TripStatus getStatus() { return status; }
    public void setStatus(TripStatus status) { this.status = status; }

    public Double getTotalPrice() { return totalPrice; }
    public void setTotalPrice(Double totalPrice) { this.totalPrice = totalPrice; }

    public List<TripSegment> getSegments() { return segments; }
    public void setSegments(List<TripSegment> segments) { this.segments = segments; }

    public Integer getPassengerCount() { return passengerCount; }
    public void setPassengerCount(Integer passengerCount) { this.passengerCount = passengerCount; }

    public CabinClass getCabinClass() { return cabinClass; }
    public void setCabinClass(CabinClass cabinClass) { this.cabinClass = cabinClass; }
}