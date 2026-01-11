package com.example.demo.repository;

import com.example.demo.entity.Airline;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface AirlineRepository extends JpaRepository<Airline, Long> {
    
    Optional<Airline> findByAirlineCode(String airlineCode);
    
    List<Airline> findByActiveTrue();
    
    @Query("SELECT a FROM Airline a WHERE a.active = true ORDER BY a.rating DESC")
    List<Airline> findActiveAirlinesByRating();
    
    @Query("SELECT a FROM Airline a WHERE a.airlineName LIKE %:name% AND a.active = true")
    List<Airline> findByAirlineNameContainingIgnoreCaseAndActiveTrue(String name);
}