package com.example.demo.repository;

import com.example.demo.entity.FlightPriceHistory;
import com.example.demo.entity.Flight;
import com.example.demo.entity.MultiCityTrip;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface FlightPriceHistoryRepository extends JpaRepository<FlightPriceHistory, Long> {
    
    List<FlightPriceHistory> findByFlightOrderByRecordedAtDesc(Flight flight);
    
    @Query("SELECT h FROM FlightPriceHistory h WHERE h.flight = :flight AND h.cabinClass = :cabinClass ORDER BY h.recordedAt DESC")
    List<FlightPriceHistory> findByFlightAndCabinClassOrderByRecordedAtDesc(@Param("flight") Flight flight, @Param("cabinClass") MultiCityTrip.CabinClass cabinClass);
    
    @Query("SELECT h FROM FlightPriceHistory h WHERE h.flight = :flight AND h.recordedAt >= :fromDate ORDER BY h.recordedAt DESC")
    List<FlightPriceHistory> findByFlightAndRecordedAtAfter(@Param("flight") Flight flight, @Param("fromDate") LocalDateTime fromDate);
    
    @Query("SELECT MIN(h.price) FROM FlightPriceHistory h WHERE h.flight = :flight AND h.cabinClass = :cabinClass AND h.recordedAt >= :fromDate")
    Double findLowestPriceByFlightAndCabinClassSince(@Param("flight") Flight flight, @Param("cabinClass") MultiCityTrip.CabinClass cabinClass, @Param("fromDate") LocalDateTime fromDate);
    
    @Query("SELECT AVG(h.price) FROM FlightPriceHistory h WHERE h.flight = :flight AND h.cabinClass = :cabinClass AND h.recordedAt >= :fromDate")
    Double findAveragePriceByFlightAndCabinClassSince(@Param("flight") Flight flight, @Param("cabinClass") MultiCityTrip.CabinClass cabinClass, @Param("fromDate") LocalDateTime fromDate);
    
    @Query("SELECT h FROM FlightPriceHistory h WHERE h.flight = :flight AND h.cabinClass = :cabinClass ORDER BY h.recordedAt DESC LIMIT 1")
    FlightPriceHistory findLatestPriceByFlightAndCabinClass(@Param("flight") Flight flight, @Param("cabinClass") MultiCityTrip.CabinClass cabinClass);
}