package com.example.demo.dto;

import com.example.demo.entity.MultiCityTrip;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import java.time.LocalDate;
import java.util.List;

public class MultiCitySearchRequest {
    @NotNull
    private List<FlightSegmentRequest> segments;
    
    @Positive
    private Integer passengerCount = 1;
    
    private MultiCityTrip.CabinClass cabinClass = MultiCityTrip.CabinClass.ECONOMY;
    
    private Boolean flexibleDates = false;
    
    private Integer flexibilityDays = 3; // +/- days for flexible search
    
    private Boolean includeNearbyAirports = false;
    
    private Double nearbyAirportRadius = 50.0; // miles
    
    private List<String> preferredAirlines;
    
    private Double maxPrice;
    
    private Integer maxLayoverHours = 24;

    public static class FlightSegmentRequest {
        @NotNull
        private String origin;
        
        @NotNull
        private String destination;
        
        @NotNull
        private LocalDate departureDate;
        
        private LocalDate returnDate; // for round trip segments
        
        private Integer segmentOrder;

        // Constructors
        public FlightSegmentRequest() {}
        
        public FlightSegmentRequest(String origin, String destination, LocalDate departureDate, Integer segmentOrder) {
            this.origin = origin;
            this.destination = destination;
            this.departureDate = departureDate;
            this.segmentOrder = segmentOrder;
        }

        // Getters and Setters
        public String getOrigin() { return origin; }
        public void setOrigin(String origin) { this.origin = origin; }

        public String getDestination() { return destination; }
        public void setDestination(String destination) { this.destination = destination; }

        public LocalDate getDepartureDate() { return departureDate; }
        public void setDepartureDate(LocalDate departureDate) { this.departureDate = departureDate; }

        public LocalDate getReturnDate() { return returnDate; }
        public void setReturnDate(LocalDate returnDate) { this.returnDate = returnDate; }

        public Integer getSegmentOrder() { return segmentOrder; }
        public void setSegmentOrder(Integer segmentOrder) { this.segmentOrder = segmentOrder; }
    }

    // Constructors
    public MultiCitySearchRequest() {}

    public MultiCitySearchRequest(List<FlightSegmentRequest> segments, Integer passengerCount) {
        this.segments = segments;
        this.passengerCount = passengerCount;
    }

    // Getters and Setters
    public List<FlightSegmentRequest> getSegments() { return segments; }
    public void setSegments(List<FlightSegmentRequest> segments) { this.segments = segments; }

    public Integer getPassengerCount() { return passengerCount; }
    public void setPassengerCount(Integer passengerCount) { this.passengerCount = passengerCount; }

    public MultiCityTrip.CabinClass getCabinClass() { return cabinClass; }
    public void setCabinClass(MultiCityTrip.CabinClass cabinClass) { this.cabinClass = cabinClass; }

    public Boolean getFlexibleDates() { return flexibleDates; }
    public void setFlexibleDates(Boolean flexibleDates) { this.flexibleDates = flexibleDates; }

    public Integer getFlexibilityDays() { return flexibilityDays; }
    public void setFlexibilityDays(Integer flexibilityDays) { this.flexibilityDays = flexibilityDays; }

    public Boolean getIncludeNearbyAirports() { return includeNearbyAirports; }
    public void setIncludeNearbyAirports(Boolean includeNearbyAirports) { this.includeNearbyAirports = includeNearbyAirports; }

    public Double getNearbyAirportRadius() { return nearbyAirportRadius; }
    public void setNearbyAirportRadius(Double nearbyAirportRadius) { this.nearbyAirportRadius = nearbyAirportRadius; }

    public List<String> getPreferredAirlines() { return preferredAirlines; }
    public void setPreferredAirlines(List<String> preferredAirlines) { this.preferredAirlines = preferredAirlines; }

    public Double getMaxPrice() { return maxPrice; }
    public void setMaxPrice(Double maxPrice) { this.maxPrice = maxPrice; }

    public Integer getMaxLayoverHours() { return maxLayoverHours; }
    public void setMaxLayoverHours(Integer maxLayoverHours) { this.maxLayoverHours = maxLayoverHours; }
}