package com.example.demo.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDateTime;

@Entity
@Table(name = "flight_price_history")
public class FlightPriceHistory {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private Long id;

    @NotNull
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "flight_id")
    private Flight flight;

    @NotNull
    @Column(name = "price")
    private Double price;

    @NotNull
    @Column(name = "recorded_at")
    private LocalDateTime recordedAt;

    @Enumerated(EnumType.STRING)
    @Column(name = "cabin_class")
    private MultiCityTrip.CabinClass cabinClass;

    @Column(name = "available_seats")
    private Integer availableSeats;

    @Column(name = "source")
    private String source; // Which API/system provided this price

    public FlightPriceHistory() {
        this.recordedAt = LocalDateTime.now();
    }

    public FlightPriceHistory(Flight flight, Double price, MultiCityTrip.CabinClass cabinClass, 
                             Integer availableSeats, String source) {
        this();
        this.flight = flight;
        this.price = price;
        this.cabinClass = cabinClass;
        this.availableSeats = availableSeats;
        this.source = source;
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Flight getFlight() { return flight; }
    public void setFlight(Flight flight) { this.flight = flight; }

    public Double getPrice() { return price; }
    public void setPrice(Double price) { this.price = price; }

    public LocalDateTime getRecordedAt() { return recordedAt; }
    public void setRecordedAt(LocalDateTime recordedAt) { this.recordedAt = recordedAt; }

    public MultiCityTrip.CabinClass getCabinClass() { return cabinClass; }
    public void setCabinClass(MultiCityTrip.CabinClass cabinClass) { this.cabinClass = cabinClass; }

    public Integer getAvailableSeats() { return availableSeats; }
    public void setAvailableSeats(Integer availableSeats) { this.availableSeats = availableSeats; }

    public String getSource() { return source; }
    public void setSource(String source) { this.source = source; }
}