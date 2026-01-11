package com.example.demo.repository;

import com.example.demo.entity.PriceAlert;
import com.example.demo.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.time.LocalDateTime;
import java.time.LocalDate;
import java.util.List;

@Repository
public interface PriceAlertRepository extends JpaRepository<PriceAlert, Long> {
    
    List<PriceAlert> findByUserAndActiveTrue(User user);
    
    List<PriceAlert> findByActiveTrueOrderByCreatedAtDesc();
    
    @Query("SELECT p FROM PriceAlert p WHERE p.active = true AND p.lastChecked IS NULL OR p.lastChecked < :checkTime")
    List<PriceAlert> findAlertsToCheck(@Param("checkTime") LocalDateTime checkTime);
    
    @Query("SELECT p FROM PriceAlert p WHERE p.active = true AND p.origin = :origin AND p.destination = :destination AND p.departureDate = :departureDate")
    List<PriceAlert> findActiveAlertsByRoute(@Param("origin") String origin, @Param("destination") String destination, @Param("departureDate") LocalDate departureDate);
    
    @Query("SELECT p FROM PriceAlert p WHERE p.user = :user AND p.origin = :origin AND p.destination = :destination AND p.departureDate = :departureDate AND p.active = true")
    PriceAlert findByUserAndRouteAndDate(@Param("user") User user, @Param("origin") String origin, @Param("destination") String destination, @Param("departureDate") LocalDate departureDate);
    
    @Query("SELECT COUNT(p) FROM PriceAlert p WHERE p.user = :user AND p.active = true")
    Long countActiveAlertsByUser(@Param("user") User user);
}