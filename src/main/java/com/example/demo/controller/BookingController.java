package com.example.demo.controller;

import com.example.demo.dto.BookingRequest;
import com.example.demo.entity.Booking;
import com.example.demo.entity.Flight;
import com.example.demo.entity.Passenger;
import com.example.demo.service.BookingService;
import com.example.demo.service.FlightService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.util.List;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:8082"})
public class BookingController {

    @Autowired
    private BookingService bookingService;

    @Autowired
    private FlightService flightService;

    @PostMapping
    public ResponseEntity<Booking> createBooking(@Valid @RequestBody BookingRequest bookingRequest) {
        try {
            Flight flight = flightService.getFlightById(bookingRequest.getFlightId())
                    .orElseThrow(() -> new RuntimeException("Flight not found"));

            Passenger passenger = new Passenger(
                    bookingRequest.getPassenger().getFirstName(),
                    bookingRequest.getPassenger().getLastName(),
                    bookingRequest.getPassenger().getEmail(),
                    bookingRequest.getPassenger().getPhone(),
                    bookingRequest.getPassenger().getPassportNumber()
            );

            Booking booking = bookingService.createBooking(flight, passenger);
            return ResponseEntity.ok(booking);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping("/{bookingReference}")
    public ResponseEntity<Booking> getBookingByReference(@PathVariable String bookingReference) {
        return bookingService.getBookingByReference(bookingReference)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/passenger/{email}")
    public List<Booking> getBookingsByEmail(@PathVariable String email) {
        return bookingService.getBookingsByEmail(email);
    }

    @PutMapping("/{bookingReference}/cancel")
    public ResponseEntity<Booking> cancelBooking(@PathVariable String bookingReference) {
        try {
            Booking booking = bookingService.cancelBooking(bookingReference);
            return ResponseEntity.ok(booking);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
}