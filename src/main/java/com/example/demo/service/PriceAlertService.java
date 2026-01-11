package com.example.demo.service;

import com.example.demo.entity.*;
import com.example.demo.repository.*;
import com.example.demo.dto.PriceComparisonResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDateTime;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class PriceAlertService {

    @Autowired
    private PriceAlertRepository priceAlertRepository;
    
    @Autowired
    private FlightRepository flightRepository;
    
    @Autowired
    private FlightPriceHistoryRepository priceHistoryRepository;
    
    @Autowired
    private EmailService emailService;

    @Transactional
    public PriceAlert createPriceAlert(User user, String origin, String destination, 
                                      LocalDate departureDate, Double targetPrice, 
                                      PriceAlert.TripType tripType) {
        
        // Check if user already has an alert for this route and date
        PriceAlert existingAlert = priceAlertRepository.findByUserAndRouteAndDate(
            user, origin, destination, departureDate
        );
        
        if (existingAlert != null && existingAlert.getActive()) {
            // Update existing alert with new target price
            existingAlert.setTargetPrice(targetPrice);
            existingAlert.setLastChecked(null); // Reset to trigger immediate check
            return priceAlertRepository.save(existingAlert);
        }
        
        PriceAlert alert = new PriceAlert(user, origin, destination, departureDate, targetPrice, tripType);
        
        // Get current price for comparison
        Double currentPrice = getCurrentPrice(origin, destination, departureDate);
        alert.setCurrentPrice(currentPrice);
        alert.setLowestPriceFound(currentPrice);
        
        return priceAlertRepository.save(alert);
    }

    @Transactional
    public void deactivatePriceAlert(Long alertId, User user) {
        Optional<PriceAlert> alertOpt = priceAlertRepository.findById(alertId);
        if (alertOpt.isPresent()) {
            PriceAlert alert = alertOpt.get();
            if (alert.getUser().getId().equals(user.getId())) {
                alert.setActive(false);
                priceAlertRepository.save(alert);
            }
        }
    }

    public List<PriceAlert> getUserPriceAlerts(User user) {
        return priceAlertRepository.findByUserAndActiveTrue(user);
    }

    @Scheduled(fixedRate = 3600000) // Run every hour
    @Transactional
    public void checkPriceAlerts() {
        LocalDateTime checkTime = LocalDateTime.now().minusHours(1);
        List<PriceAlert> alertsToCheck = priceAlertRepository.findAlertsToCheck(checkTime);
        
        for (PriceAlert alert : alertsToCheck) {
            checkSingleAlert(alert);
        }
    }

    @Transactional
    public void checkSingleAlert(PriceAlert alert) {
        try {
            Double currentPrice = getCurrentPrice(alert.getOrigin(), alert.getDestination(), alert.getDepartureDate());
            
            if (currentPrice != null) {
                Double previousPrice = alert.getCurrentPrice();
                alert.setCurrentPrice(currentPrice);
                alert.setLastChecked(LocalDateTime.now());
                
                // Update lowest price if current price is lower
                if (alert.getLowestPriceFound() == null || currentPrice < alert.getLowestPriceFound()) {
                    alert.setLowestPriceFound(currentPrice);
                }
                
                // Check if alert should be triggered
                boolean shouldAlert = false;
                String alertMessage = "";
                
                if (currentPrice <= alert.getTargetPrice()) {
                    shouldAlert = true;
                    alertMessage = String.format("Price Alert: Flight from %s to %s on %s is now $%.2f (Target: $%.2f)",
                        alert.getOrigin(), alert.getDestination(), alert.getDepartureDate(), currentPrice, alert.getTargetPrice());
                }
                else if (previousPrice != null && currentPrice < previousPrice * 0.9) { // 10% drop
                    shouldAlert = true;
                    alertMessage = String.format("Price Drop Alert: Flight from %s to %s on %s dropped to $%.2f (was $%.2f)",
                        alert.getOrigin(), alert.getDestination(), alert.getDepartureDate(), currentPrice, previousPrice);
                }
                
                if (shouldAlert) {
                    sendPriceAlert(alert, alertMessage, currentPrice);
                }
                
                priceAlertRepository.save(alert);
            }
        } catch (Exception e) {
            System.err.println("Error checking price alert " + alert.getId() + ": " + e.getMessage());
        }
    }

    private Double getCurrentPrice(String origin, String destination, LocalDate date) {
        LocalDateTime startOfDay = date.atStartOfDay();
        LocalDateTime endOfDay = date.atTime(23, 59, 59);
        
        List<Flight> flights = flightRepository.findByOriginAndDestinationAndDepartureTimeBetween(
            origin, destination, startOfDay, endOfDay
        );
        
        if (flights.isEmpty()) {
            return null;
        }
        
        // Return the lowest price found
        return flights.stream()
            .mapToDouble(Flight::getPrice)
            .min()
            .orElse(0.0);
    }

    private void sendPriceAlert(PriceAlert alert, String message, Double currentPrice) {
        try {
            String subject = "Flight Price Alert - " + alert.getOrigin() + " to " + alert.getDestination();
            String body = buildAlertEmailBody(alert, message, currentPrice);
            
            emailService.sendEmail(alert.getUser().getEmail(), subject, body);
        } catch (Exception e) {
            System.err.println("Error sending price alert email: " + e.getMessage());
        }
    }

    private String buildAlertEmailBody(PriceAlert alert, String message, Double currentPrice) {
        StringBuilder body = new StringBuilder();
        body.append("Hello ").append(alert.getUser().getFirstName()).append(",\n\n");
        body.append(message).append("\n\n");
        body.append("Flight Details:\n");
        body.append("Route: ").append(alert.getOrigin()).append(" → ").append(alert.getDestination()).append("\n");
        body.append("Date: ").append(alert.getDepartureDate()).append("\n");
        body.append("Current Price: $").append(String.format("%.2f", currentPrice)).append("\n");
        body.append("Your Target Price: $").append(String.format("%.2f", alert.getTargetPrice())).append("\n");
        body.append("Lowest Price Found: $").append(String.format("%.2f", alert.getLowestPriceFound())).append("\n\n");
        body.append("Don't wait too long - flight prices can change quickly!\n\n");
        body.append("Happy travels,\n");
        body.append("The Flymate Team");
        
        return body.toString();
    }

    @Transactional
    public void recordPriceHistory(Flight flight, Double price, MultiCityTrip.CabinClass cabinClass, String source) {
        FlightPriceHistory history = new FlightPriceHistory(flight, price, cabinClass, flight.getAvailableSeats(), source);
        priceHistoryRepository.save(history);
    }

    public List<FlightPriceHistory> getPriceHistory(Flight flight, int days) {
        LocalDateTime fromDate = LocalDateTime.now().minusDays(days);
        return priceHistoryRepository.findByFlightAndRecordedAtAfter(flight, fromDate);
    }
}