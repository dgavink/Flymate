package com.example.demo.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDateTime;

@Entity
@Table(name = "trip_segments")
public class TripSegment {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private Long id;

    @NotNull
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "multi_city_trip_id")
    private MultiCityTrip multiCityTrip;

    @NotNull
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "flight_id")
    private Flight flight;

    @NotNull
    @Column(name = "segment_order")
    private Integer segmentOrder;

    @Column(name = "departure_airport")
    private String departureAirport;

    @Column(name = "arrival_airport")
    private String arrivalAirport;

    @Column(name = "departure_time")
    private LocalDateTime departureTime;

    @Column(name = "arrival_time")
    private LocalDateTime arrivalTime;

    @Column(name = "layover_duration")
    private Long layoverDuration; // in minutes

    @Column(name = "segment_price")
    private Double segmentPrice;

    @Enumerated(EnumType.STRING)
    @Column(name = "status")
    private SegmentStatus status;

    public enum SegmentStatus {
        PENDING, CONFIRMED, CANCELLED
    }

    public TripSegment() {
        this.status = SegmentStatus.PENDING;
    }

    public TripSegment(MultiCityTrip multiCityTrip, Flight flight, Integer segmentOrder, 
                       String departureAirport, String arrivalAirport, Double segmentPrice) {
        this();
        this.multiCityTrip = multiCityTrip;
        this.flight = flight;
        this.segmentOrder = segmentOrder;
        this.departureAirport = departureAirport;
        this.arrivalAirport = arrivalAirport;
        this.segmentPrice = segmentPrice;
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public MultiCityTrip getMultiCityTrip() { return multiCityTrip; }
    public void setMultiCityTrip(MultiCityTrip multiCityTrip) { this.multiCityTrip = multiCityTrip; }

    public Flight getFlight() { return flight; }
    public void setFlight(Flight flight) { this.flight = flight; }

    public Integer getSegmentOrder() { return segmentOrder; }
    public void setSegmentOrder(Integer segmentOrder) { this.segmentOrder = segmentOrder; }

    public String getDepartureAirport() { return departureAirport; }
    public void setDepartureAirport(String departureAirport) { this.departureAirport = departureAirport; }

    public String getArrivalAirport() { return arrivalAirport; }
    public void setArrivalAirport(String arrivalAirport) { this.arrivalAirport = arrivalAirport; }

    public LocalDateTime getDepartureTime() { return departureTime; }
    public void setDepartureTime(LocalDateTime departureTime) { this.departureTime = departureTime; }

    public LocalDateTime getArrivalTime() { return arrivalTime; }
    public void setArrivalTime(LocalDateTime arrivalTime) { this.arrivalTime = arrivalTime; }

    public Long getLayoverDuration() { return layoverDuration; }
    public void setLayoverDuration(Long layoverDuration) { this.layoverDuration = layoverDuration; }

    public Double getSegmentPrice() { return segmentPrice; }
    public void setSegmentPrice(Double segmentPrice) { this.segmentPrice = segmentPrice; }

    public SegmentStatus getStatus() { return status; }
    public void setStatus(SegmentStatus status) { this.status = status; }
}