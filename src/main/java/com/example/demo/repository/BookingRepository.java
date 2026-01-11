package com.example.demo.repository;

import com.example.demo.entity.Booking;
import com.example.demo.entity.Passenger;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {
    
    Optional<Booking> findByBookingReference(String bookingReference);
    
    List<Booking> findByPassenger(Passenger passenger);
    
    List<Booking> findByPassengerEmail(String email);
    
    List<Booking> findByStatus(Booking.BookingStatus status);
}