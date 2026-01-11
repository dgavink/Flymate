package com.example.demo.repository;

import com.example.demo.entity.TripSegment;
import com.example.demo.entity.MultiCityTrip;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface TripSegmentRepository extends JpaRepository<TripSegment, Long> {
    
    List<TripSegment> findByMultiCityTripOrderBySegmentOrder(MultiCityTrip multiCityTrip);
    
    @Query("SELECT s FROM TripSegment s WHERE s.multiCityTrip = :trip AND s.segmentOrder = :order")
    TripSegment findByMultiCityTripAndSegmentOrder(@Param("trip") MultiCityTrip trip, @Param("order") Integer segmentOrder);
    
    @Query("SELECT s FROM TripSegment s WHERE s.multiCityTrip = :trip AND s.status = :status ORDER BY s.segmentOrder")
    List<TripSegment> findByMultiCityTripAndStatus(@Param("trip") MultiCityTrip trip, @Param("status") TripSegment.SegmentStatus status);
    
    @Query("SELECT COUNT(s) FROM TripSegment s WHERE s.multiCityTrip = :trip")
    Long countByMultiCityTrip(@Param("trip") MultiCityTrip trip);
}