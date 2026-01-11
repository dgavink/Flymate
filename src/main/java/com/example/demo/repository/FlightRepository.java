package com.example.demo.repository;

import com.example.demo.entity.Flight;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface FlightRepository extends JpaRepository<Flight, Long> {
    
    @Query("SELECT f FROM Flight f WHERE f.origin = :origin AND f.destination = :destination " +
           "AND DATE(f.departureTime) = DATE(:departureDate) AND f.availableSeats > 0")
    List<Flight> findAvailableFlights(@Param("origin") String origin, 
                                     @Param("destination") String destination,
                                     @Param("departureDate") LocalDateTime departureDate);
    
    List<Flight> findByOriginAndDestination(String origin, String destination);
    
    List<Flight> findByAirline(String airline);
    
    @Query("SELECT DISTINCT f.origin FROM Flight f ORDER BY f.origin")
    List<String> findAllOrigins();
    
    @Query("SELECT DISTINCT f.destination FROM Flight f ORDER BY f.destination")
    List<String> findAllDestinations();
    
    List<Flight> findByOriginAndDestinationAndDepartureTimeBetween(String origin, String destination, 
                                                                   LocalDateTime startTime, LocalDateTime endTime);
    
    @Query("SELECT f FROM Flight f WHERE f.price <= :maxPrice AND f.availableSeats > 0 ORDER BY f.price")
    List<Flight> findFlightsByMaxPrice(@Param("maxPrice") Double maxPrice);
    
    @Query("SELECT f FROM Flight f WHERE f.airline IN :airlines AND f.availableSeats > 0")
    List<Flight> findByAirlineIn(@Param("airlines") List<String> airlines);
}