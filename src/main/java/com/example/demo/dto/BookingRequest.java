package com.example.demo.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;

public class BookingRequest {
    
    @NotNull
    private Long flightId;
    
    @Valid
    @NotNull
    private PassengerRequest passenger;
    
    public BookingRequest() {}
    
    public BookingRequest(Long flightId, PassengerRequest passenger) {
        this.flightId = flightId;
        this.passenger = passenger;
    }
    
    public Long getFlightId() {
        return flightId;
    }
    
    public void setFlightId(Long flightId) {
        this.flightId = flightId;
    }
    
    public PassengerRequest getPassenger() {
        return passenger;
    }
    
    public void setPassenger(PassengerRequest passenger) {
        this.passenger = passenger;
    }
}