package com.example.demo.config;

import com.example.demo.entity.Flight;
import com.example.demo.entity.User;
import com.example.demo.repository.FlightRepository;
import com.example.demo.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private FlightRepository flightRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        try {
            System.out.println("Database connection successful!");
            System.out.println("Current flight count: " + flightRepository.count());
            System.out.println("Current user count: " + userRepository.count());
        } catch (Exception e) {
            System.err.println("Database connection failed: " + e.getMessage());
            return;
        }
        
        if (flightRepository.count() == 0) {
            List<Flight> sampleFlights = Arrays.asList(
                new Flight("AA101", "American Airlines", "New York", "Los Angeles", 
                          LocalDateTime.now().plusDays(1).withHour(8).withMinute(0),
                          LocalDateTime.now().plusDays(1).withHour(14).withMinute(30),
                          350.00, 150, "Boeing 737"),
                new Flight("UA202", "United Airlines", "New York", "Chicago", 
                          LocalDateTime.now().plusDays(2).withHour(10).withMinute(15),
                          LocalDateTime.now().plusDays(2).withHour(13).withMinute(45),
                          220.00, 180, "Airbus A320"),
                new Flight("DL303", "Delta Airlines", "Los Angeles", "Miami", 
                          LocalDateTime.now().plusDays(3).withHour(16).withMinute(20),
                          LocalDateTime.now().plusDays(3).withHour(21).withMinute(50),
                          480.00, 120, "Boeing 757"),
                new Flight("SW404", "Southwest Airlines", "Chicago", "Denver", 
                          LocalDateTime.now().plusDays(1).withHour(12).withMinute(0),
                          LocalDateTime.now().plusDays(1).withHour(14).withMinute(30),
                          180.00, 160, "Boeing 737"),
                new Flight("JB505", "JetBlue Airways", "Boston", "Orlando", 
                          LocalDateTime.now().plusDays(4).withHour(7).withMinute(45),
                          LocalDateTime.now().plusDays(4).withHour(11).withMinute(15),
                          290.00, 140, "Airbus A321"),
                new Flight("AS606", "Alaska Airlines", "Seattle", "San Francisco", 
                          LocalDateTime.now().plusDays(2).withHour(18).withMinute(30),
                          LocalDateTime.now().plusDays(2).withHour(20).withMinute(45),
                          150.00, 100, "Boeing 737")
            );
            
            flightRepository.saveAll(sampleFlights);
            System.out.println("Sample flight data initialized!");
        }
        
        // Initialize a test user if none exists (for development only)
        if (userRepository.count() == 0) {
            User testUser = new User("John", "Doe", "test@example.com", passwordEncoder.encode("password123"));
            testUser.setPhoneNumber("1234567890");
            testUser.setEmailVerified(true); // Pre-verify for testing
            userRepository.save(testUser);
            System.out.println("Test user created: test@example.com / password123 (email pre-verified)");
        }
    }
}