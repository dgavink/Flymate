package com.example.demo.repository;

import com.example.demo.entity.Airport;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface AirportRepository extends JpaRepository<Airport, Long> {
    
    Optional<Airport> findByAirportCode(String airportCode);
    
    List<Airport> findByActiveTrue();
    
    List<Airport> findByCity(String city);
    
    List<Airport> findByCountry(String country);
    
    @Query("SELECT a FROM Airport a WHERE a.city LIKE %:query% OR a.airportName LIKE %:query% OR a.airportCode LIKE %:query% AND a.active = true")
    List<Airport> searchAirports(@Param("query") String query);
    
    @Query("SELECT a FROM Airport a WHERE a.city = :city AND a.active = true")
    List<Airport> findActiveByCityIgnoreCase(@Param("city") String city);
    
    // Find nearby airports using latitude and longitude (simplified distance calculation)
    @Query(value = "SELECT * FROM airports a WHERE a.active = true AND " +
           "SQRT(POWER(69.1 * (a.latitude - :lat), 2) + POWER(69.1 * (:lng - a.longitude) * COS(a.latitude / 57.3), 2)) < :radiusInMiles " +
           "ORDER BY SQRT(POWER(69.1 * (a.latitude - :lat), 2) + POWER(69.1 * (:lng - a.longitude) * COS(a.latitude / 57.3), 2))", 
           nativeQuery = true)
    List<Airport> findNearbyAirports(@Param("lat") Double latitude, @Param("lng") Double longitude, @Param("radiusInMiles") Double radiusInMiles);
}