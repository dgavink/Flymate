package com.example.demo.controller;

import com.example.demo.dto.MultiCitySearchRequest;
import com.example.demo.dto.PriceComparisonResponse;
import com.example.demo.entity.*;
import com.example.demo.repository.*;
import com.example.demo.service.MultiAirlineSearchService;
import com.example.demo.util.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import java.util.*;

@RestController
@RequestMapping("/api/multi-city")
@CrossOrigin(origins = "http://localhost:3000")
public class MultiCityController {

    @Autowired
    private MultiAirlineSearchService searchService;
    
    @Autowired
    private MultiCityTripRepository tripRepository;
    
    @Autowired
    private TripSegmentRepository segmentRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private JwtUtil jwtUtil;

    @PostMapping("/search")
    public ResponseEntity<Map<String, Object>> searchMultiCityFlights(
            @Valid @RequestBody MultiCitySearchRequest request) {
        
        try {
            PriceComparisonResponse response = searchService.searchMultiAirlineFlights(request);
            
            Map<String, Object> responseMap = new HashMap<>();
            responseMap.put("success", true);
            responseMap.put("data", response);
            responseMap.put("message", "Multi-city flight search completed successfully");
            
            return ResponseEntity.ok(responseMap);
            
        } catch (Exception e) {
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("success", false);
            errorResponse.put("message", "Error searching flights: " + e.getMessage());
            
            return ResponseEntity.badRequest().body(errorResponse);
        }
    }

    @PostMapping("/book")
    public ResponseEntity<Map<String, Object>> bookMultiCityTrip(
            @RequestBody Map<String, Object> bookingRequest,
            HttpServletRequest request) {
        
        try {
            String token = request.getHeader("Authorization");
            if (token == null || !token.startsWith("Bearer ")) {
                Map<String, Object> errorResponse = new HashMap<>();
                errorResponse.put("success", false);
                errorResponse.put("message", "Authorization token required");
                return ResponseEntity.status(401).body(errorResponse);
            }

            String jwt = token.substring(7);
            String email = jwtUtil.getEmailFromToken(jwt);
            
            Optional<User> userOpt = userRepository.findByEmail(email);
            if (!userOpt.isPresent()) {
                Map<String, Object> errorResponse = new HashMap<>();
                errorResponse.put("success", false);
                errorResponse.put("message", "User not found");
                return ResponseEntity.status(404).body(errorResponse);
            }

            User user = userOpt.get();
            
            // Create multi-city trip
            MultiCityTrip trip = new MultiCityTrip();
            trip.setUser(user);
            trip.setTripReference("MC-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
            trip.setPassengerCount((Integer) bookingRequest.get("passengerCount"));
            
            String cabinClassStr = (String) bookingRequest.get("cabinClass");
            trip.setCabinClass(MultiCityTrip.CabinClass.valueOf(cabinClassStr));
            
            // Calculate total price from segments
            @SuppressWarnings("unchecked")
            List<Map<String, Object>> segments = (List<Map<String, Object>>) bookingRequest.get("segments");
            double totalPrice = 0.0;
            
            for (Map<String, Object> segmentData : segments) {
                totalPrice += ((Number) segmentData.get("price")).doubleValue();
            }
            
            trip.setTotalPrice(totalPrice);
            trip.setStatus(MultiCityTrip.TripStatus.CONFIRMED);
            
            MultiCityTrip savedTrip = tripRepository.save(trip);
            
            Map<String, Object> successResponse = new HashMap<>();
            successResponse.put("success", true);
            successResponse.put("tripReference", savedTrip.getTripReference());
            successResponse.put("totalPrice", savedTrip.getTotalPrice());
            successResponse.put("message", "Multi-city trip booked successfully");
            
            return ResponseEntity.ok(successResponse);
            
        } catch (Exception e) {
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("success", false);
            errorResponse.put("message", "Error booking trip: " + e.getMessage());
            
            return ResponseEntity.badRequest().body(errorResponse);
        }
    }

    @GetMapping("/trips")
    public ResponseEntity<Map<String, Object>> getUserTrips(HttpServletRequest request) {
        
        try {
            String token = request.getHeader("Authorization");
            if (token == null || !token.startsWith("Bearer ")) {
                Map<String, Object> errorResponse = new HashMap<>();
                errorResponse.put("success", false);
                errorResponse.put("message", "Authorization token required");
                return ResponseEntity.status(401).body(errorResponse);
            }

            String jwt = token.substring(7);
            String email = jwtUtil.getEmailFromToken(jwt);
            
            Optional<User> userOpt = userRepository.findByEmail(email);
            if (!userOpt.isPresent()) {
                Map<String, Object> errorResponse = new HashMap<>();
                errorResponse.put("success", false);
                errorResponse.put("message", "User not found");
                return ResponseEntity.status(404).body(errorResponse);
            }

            User user = userOpt.get();
            List<MultiCityTrip> trips = tripRepository.findByUserOrderByCreatedAtDesc(user);
            
            Map<String, Object> successResponse = new HashMap<>();
            successResponse.put("success", true);
            successResponse.put("trips", trips);
            successResponse.put("message", "Trips retrieved successfully");
            
            return ResponseEntity.ok(successResponse);
            
        } catch (Exception e) {
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("success", false);
            errorResponse.put("message", "Error retrieving trips: " + e.getMessage());
            
            return ResponseEntity.badRequest().body(errorResponse);
        }
    }

    @GetMapping("/trip/{tripReference}")
    public ResponseEntity<Map<String, Object>> getTripDetails(@PathVariable String tripReference) {
        
        try {
            Optional<MultiCityTrip> tripOpt = tripRepository.findByTripReference(tripReference);
            
            if (!tripOpt.isPresent()) {
                Map<String, Object> errorResponse = new HashMap<>();
                errorResponse.put("success", false);
                errorResponse.put("message", "Trip not found");
                return ResponseEntity.status(404).body(errorResponse);
            }

            MultiCityTrip trip = tripOpt.get();
            List<TripSegment> segments = segmentRepository.findByMultiCityTripOrderBySegmentOrder(trip);
            
            Map<String, Object> tripDetails = new HashMap<>();
            tripDetails.put("trip", trip);
            tripDetails.put("segments", segments);
            
            Map<String, Object> successResponse = new HashMap<>();
            successResponse.put("success", true);
            successResponse.put("data", tripDetails);
            successResponse.put("message", "Trip details retrieved successfully");
            
            return ResponseEntity.ok(successResponse);
            
        } catch (Exception e) {
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("success", false);
            errorResponse.put("message", "Error retrieving trip details: " + e.getMessage());
            
            return ResponseEntity.badRequest().body(errorResponse);
        }
    }

    @DeleteMapping("/trip/{tripReference}")
    public ResponseEntity<Map<String, Object>> cancelTrip(
            @PathVariable String tripReference,
            HttpServletRequest request) {
        
        try {
            String token = request.getHeader("Authorization");
            if (token == null || !token.startsWith("Bearer ")) {
                Map<String, Object> errorResponse = new HashMap<>();
                errorResponse.put("success", false);
                errorResponse.put("message", "Authorization token required");
                return ResponseEntity.status(401).body(errorResponse);
            }

            String jwt = token.substring(7);
            String email = jwtUtil.getEmailFromToken(jwt);
            
            Optional<User> userOpt = userRepository.findByEmail(email);
            if (!userOpt.isPresent()) {
                Map<String, Object> errorResponse = new HashMap<>();
                errorResponse.put("success", false);
                errorResponse.put("message", "User not found");
                return ResponseEntity.status(404).body(errorResponse);
            }

            User user = userOpt.get();
            Optional<MultiCityTrip> tripOpt = tripRepository.findByTripReference(tripReference);
            
            if (!tripOpt.isPresent()) {
                Map<String, Object> errorResponse = new HashMap<>();
                errorResponse.put("success", false);
                errorResponse.put("message", "Trip not found");
                return ResponseEntity.status(404).body(errorResponse);
            }

            MultiCityTrip trip = tripOpt.get();
            
            // Verify trip belongs to user
            if (!trip.getUser().getId().equals(user.getId())) {
                Map<String, Object> errorResponse = new HashMap<>();
                errorResponse.put("success", false);
                errorResponse.put("message", "Unauthorized to cancel this trip");
                return ResponseEntity.status(403).body(errorResponse);
            }

            // Cancel the trip
            trip.setStatus(MultiCityTrip.TripStatus.CANCELLED);
            tripRepository.save(trip);
            
            Map<String, Object> successResponse = new HashMap<>();
            successResponse.put("success", true);
            successResponse.put("message", "Trip cancelled successfully");
            
            return ResponseEntity.ok(successResponse);
            
        } catch (Exception e) {
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("success", false);
            errorResponse.put("message", "Error cancelling trip: " + e.getMessage());
            
            return ResponseEntity.badRequest().body(errorResponse);
        }
    }
}