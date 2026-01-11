package com.example.demo.controller;

import com.example.demo.entity.*;
import com.example.demo.repository.UserRepository;
import com.example.demo.service.PriceAlertService;
import com.example.demo.util.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import java.time.LocalDate;
import java.util.*;

@RestController
@RequestMapping("/api/price-alerts")
@CrossOrigin(origins = "http://localhost:3000")
public class PriceAlertController {

    @Autowired
    private PriceAlertService priceAlertService;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private JwtUtil jwtUtil;

    @PostMapping("/create")
    public ResponseEntity<Map<String, Object>> createPriceAlert(
            @RequestBody Map<String, Object> alertRequest,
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
            
            String origin = (String) alertRequest.get("origin");
            String destination = (String) alertRequest.get("destination");
            String departureDateStr = (String) alertRequest.get("departureDate");
            LocalDate departureDate = LocalDate.parse(departureDateStr);
            Double targetPrice = ((Number) alertRequest.get("targetPrice")).doubleValue();
            String tripTypeStr = (String) alertRequest.get("tripType");
            PriceAlert.TripType tripType = PriceAlert.TripType.valueOf(tripTypeStr);
            
            PriceAlert alert = priceAlertService.createPriceAlert(
                user, origin, destination, departureDate, targetPrice, tripType
            );
            
            Map<String, Object> successResponse = new HashMap<>();
            successResponse.put("success", true);
            successResponse.put("alert", createAlertResponse(alert));
            successResponse.put("message", "Price alert created successfully");
            
            return ResponseEntity.ok(successResponse);
            
        } catch (Exception e) {
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("success", false);
            errorResponse.put("message", "Error creating price alert: " + e.getMessage());
            
            return ResponseEntity.badRequest().body(errorResponse);
        }
    }

    @GetMapping("/my-alerts")
    public ResponseEntity<Map<String, Object>> getUserPriceAlerts(HttpServletRequest request) {
        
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
            List<PriceAlert> alerts = priceAlertService.getUserPriceAlerts(user);
            
            List<Map<String, Object>> alertsResponse = new ArrayList<>();
            for (PriceAlert alert : alerts) {
                alertsResponse.add(createAlertResponse(alert));
            }
            
            Map<String, Object> successResponse = new HashMap<>();
            successResponse.put("success", true);
            successResponse.put("alerts", alertsResponse);
            successResponse.put("message", "Price alerts retrieved successfully");
            
            return ResponseEntity.ok(successResponse);
            
        } catch (Exception e) {
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("success", false);
            errorResponse.put("message", "Error retrieving price alerts: " + e.getMessage());
            
            return ResponseEntity.badRequest().body(errorResponse);
        }
    }

    @PostMapping("/check/{alertId}")
    public ResponseEntity<Map<String, Object>> checkPriceAlert(
            @PathVariable Long alertId,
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
            List<PriceAlert> userAlerts = priceAlertService.getUserPriceAlerts(user);
            
            PriceAlert targetAlert = null;
            for (PriceAlert alert : userAlerts) {
                if (alert.getId().equals(alertId)) {
                    targetAlert = alert;
                    break;
                }
            }
            
            if (targetAlert == null) {
                Map<String, Object> errorResponse = new HashMap<>();
                errorResponse.put("success", false);
                errorResponse.put("message", "Price alert not found or not authorized");
                return ResponseEntity.status(404).body(errorResponse);
            }

            priceAlertService.checkSingleAlert(targetAlert);
            
            Map<String, Object> successResponse = new HashMap<>();
            successResponse.put("success", true);
            successResponse.put("message", "Price alert checked successfully");
            
            return ResponseEntity.ok(successResponse);
            
        } catch (Exception e) {
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("success", false);
            errorResponse.put("message", "Error checking price alert: " + e.getMessage());
            
            return ResponseEntity.badRequest().body(errorResponse);
        }
    }

    @DeleteMapping("/{alertId}")
    public ResponseEntity<Map<String, Object>> deactivatePriceAlert(
            @PathVariable Long alertId,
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
            priceAlertService.deactivatePriceAlert(alertId, user);
            
            Map<String, Object> successResponse = new HashMap<>();
            successResponse.put("success", true);
            successResponse.put("message", "Price alert deactivated successfully");
            
            return ResponseEntity.ok(successResponse);
            
        } catch (Exception e) {
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("success", false);
            errorResponse.put("message", "Error deactivating price alert: " + e.getMessage());
            
            return ResponseEntity.badRequest().body(errorResponse);
        }
    }

    private Map<String, Object> createAlertResponse(PriceAlert alert) {
        Map<String, Object> alertMap = new HashMap<>();
        alertMap.put("id", alert.getId());
        alertMap.put("origin", alert.getOrigin());
        alertMap.put("destination", alert.getDestination());
        alertMap.put("departureDate", alert.getDepartureDate().toString());
        alertMap.put("targetPrice", alert.getTargetPrice());
        alertMap.put("currentPrice", alert.getCurrentPrice());
        alertMap.put("lowestPriceFound", alert.getLowestPriceFound());
        alertMap.put("active", alert.getActive());
        alertMap.put("createdAt", alert.getCreatedAt().toString());
        alertMap.put("lastChecked", alert.getLastChecked() != null ? alert.getLastChecked().toString() : null);
        alertMap.put("tripType", alert.getTripType().name());
        alertMap.put("passengerCount", alert.getPassengerCount());
        
        // Calculate status
        String status = "MONITORING";
        if (alert.getCurrentPrice() != null && alert.getCurrentPrice() <= alert.getTargetPrice()) {
            status = "TARGET_MET";
        } else if (alert.getCurrentPrice() != null && alert.getLowestPriceFound() != null && 
                   alert.getCurrentPrice().equals(alert.getLowestPriceFound())) {
            status = "LOWEST_FOUND";
        }
        alertMap.put("status", status);
        
        return alertMap;
    }
}