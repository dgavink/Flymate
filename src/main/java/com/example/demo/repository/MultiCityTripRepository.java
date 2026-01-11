package com.example.demo.repository;

import com.example.demo.entity.MultiCityTrip;
import com.example.demo.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface MultiCityTripRepository extends JpaRepository<MultiCityTrip, Long> {
    
    Optional<MultiCityTrip> findByTripReference(String tripReference);
    
    List<MultiCityTrip> findByUserOrderByCreatedAtDesc(User user);
    
    List<MultiCityTrip> findByUserAndStatusOrderByCreatedAtDesc(User user, MultiCityTrip.TripStatus status);
    
    @Query("SELECT t FROM MultiCityTrip t WHERE t.user = :user AND t.createdAt >= :fromDate")
    List<MultiCityTrip> findByUserAndCreatedAtAfter(@Param("user") User user, @Param("fromDate") LocalDateTime fromDate);
    
    @Query("SELECT COUNT(t) FROM MultiCityTrip t WHERE t.user = :user AND t.status = :status")
    Long countByUserAndStatus(@Param("user") User user, @Param("status") MultiCityTrip.TripStatus status);
}