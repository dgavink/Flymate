package com.example.demo.service;

import com.example.demo.entity.Booking;
import com.example.demo.entity.Flight;
import com.example.demo.entity.Passenger;
import com.example.demo.repository.BookingRepository;
import com.example.demo.repository.PassengerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class BookingService {

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private PassengerRepository passengerRepository;

    @Autowired
    private FlightService flightService;

    @Transactional
    public Booking createBooking(Flight flight, Passenger passenger) {
        if (!flightService.updateAvailableSeats(flight.getId(), 1)) {
            throw new RuntimeException("No available seats on this flight");
        }

        Optional<Passenger> existingPassenger = passengerRepository.findByEmail(passenger.getEmail());
        Passenger savedPassenger = existingPassenger.orElse(passengerRepository.save(passenger));

        String bookingReference = generateBookingReference();
        Booking booking = new Booking(flight, savedPassenger, bookingReference, flight.getPrice());
        booking.setStatus(Booking.BookingStatus.CONFIRMED);
        
        return bookingRepository.save(booking);
    }

    @Transactional
    public Booking createPendingBooking(Flight flight, Passenger passenger, String seatNumber) {
        if (!flightService.updateAvailableSeats(flight.getId(), 1)) {
            throw new RuntimeException("No available seats on this flight");
        }

        Optional<Passenger> existingPassenger = passengerRepository.findByEmail(passenger.getEmail());
        Passenger savedPassenger = existingPassenger.orElse(passengerRepository.save(passenger));

        String bookingReference = generateBookingReference();
        Booking booking = new Booking(flight, savedPassenger, bookingReference, flight.getPrice());
        booking.setStatus(Booking.BookingStatus.PENDING);
        if (seatNumber != null && !seatNumber.trim().isEmpty()) {
            booking.setSeatNumber(seatNumber);
        }
        
        return bookingRepository.save(booking);
    }

    @Transactional
    public Booking updateBooking(Booking booking) {
        return bookingRepository.save(booking);
    }

    public Optional<Booking> getBookingByReference(String bookingReference) {
        return bookingRepository.findByBookingReference(bookingReference);
    }

    public List<Booking> getBookingsByEmail(String email) {
        return bookingRepository.findByPassengerEmail(email);
    }

    public Booking cancelBooking(String bookingReference) {
        Optional<Booking> bookingOpt = bookingRepository.findByBookingReference(bookingReference);
        if (bookingOpt.isPresent()) {
            Booking booking = bookingOpt.get();
            booking.setStatus(Booking.BookingStatus.CANCELLED);
            
            Flight flight = booking.getFlight();
            flight.setAvailableSeats(flight.getAvailableSeats() + 1);
            flightService.saveFlight(flight);
            
            return bookingRepository.save(booking);
        }
        throw new RuntimeException("Booking not found");
    }

    private String generateBookingReference() {
        return "BK" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();
    }
}