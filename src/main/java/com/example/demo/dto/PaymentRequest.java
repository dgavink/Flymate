package com.example.demo.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

public class PaymentRequest {
    @NotNull
    private Long flightId;
    
    @NotNull
    private PassengerRequest passenger;
    
    @NotNull
    @Positive
    private Long amount;
    
    @NotNull
    private String currency;
    
    private String seatNumber;

    public PaymentRequest() {
        this.currency = "usd";
    }

    public Long getFlightId() { return flightId; }
    public void setFlightId(Long flightId) { this.flightId = flightId; }

    public PassengerRequest getPassenger() { return passenger; }
    public void setPassenger(PassengerRequest passenger) { this.passenger = passenger; }

    public Long getAmount() { return amount; }
    public void setAmount(Long amount) { this.amount = amount; }

    public String getCurrency() { return currency; }
    public void setCurrency(String currency) { this.currency = currency; }

    public String getSeatNumber() { return seatNumber; }
    public void setSeatNumber(String seatNumber) { this.seatNumber = seatNumber; }
}