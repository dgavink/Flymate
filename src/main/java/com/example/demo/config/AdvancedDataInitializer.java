package com.example.demo.config;

import com.example.demo.entity.*;
import com.example.demo.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;
import java.util.Arrays;
import java.util.List;

@Component
@Order(2) // Run after basic DataInitializer
public class AdvancedDataInitializer implements CommandLineRunner {

    @Autowired
    private AirlineRepository airlineRepository;

    @Autowired
    private AirportRepository airportRepository;

    @Override
    public void run(String... args) throws Exception {
        initializeAirlines();
        initializeAirports();
        System.out.println("Advanced data initialization completed!");
    }

    private void initializeAirlines() {
        if (airlineRepository.count() > 0) {
            return; // Data already exists
        }

        List<Airline> airlines = Arrays.asList(
            new Airline("SL", "SriLankan Airlines", "https://example.com/srilankan-logo.png", "https://www.srilankan.com"),
            new Airline("EK", "Emirates", "https://example.com/emirates-logo.png", "https://www.emirates.com"),
            new Airline("QR", "Qatar Airways", "https://example.com/qatar-logo.png", "https://www.qatarairways.com"),
            new Airline("SQ", "Singapore Airlines", "https://example.com/singapore-logo.png", "https://www.singaporeair.com"),
            new Airline("TK", "Turkish Airlines", "https://example.com/turkish-logo.png", "https://www.turkishairlines.com"),
            new Airline("EY", "Etihad Airways", "https://example.com/etihad-logo.png", "https://www.etihad.com"),
            new Airline("BA", "British Airways", "https://example.com/ba-logo.png", "https://www.britishairways.com"),
            new Airline("LH", "Lufthansa", "https://example.com/lufthansa-logo.png", "https://www.lufthansa.com"),
            new Airline("AF", "Air France", "https://example.com/airfrance-logo.png", "https://www.airfrance.com"),
            new Airline("KL", "KLM", "https://example.com/klm-logo.png", "https://www.klm.com")
        );

        // Set ratings and baggage policies
        airlines.get(0).setRating(4.2); // SriLankan
        airlines.get(0).setBaggagePolicy("23kg checked, 7kg cabin");

        airlines.get(1).setRating(4.5); // Emirates
        airlines.get(1).setBaggagePolicy("30kg checked, 7kg cabin");

        airlines.get(2).setRating(4.7); // Qatar Airways
        airlines.get(2).setBaggagePolicy("30kg checked, 7kg cabin");

        airlines.get(3).setRating(4.6); // Singapore Airlines
        airlines.get(3).setBaggagePolicy("30kg checked, 7kg cabin");

        airlines.get(4).setRating(4.3); // Turkish Airlines
        airlines.get(4).setBaggagePolicy("23kg checked, 8kg cabin");

        airlines.get(5).setRating(4.4); // Etihad
        airlines.get(5).setBaggagePolicy("30kg checked, 7kg cabin");

        airlines.get(6).setRating(4.1); // British Airways
        airlines.get(6).setBaggagePolicy("23kg checked, 6kg cabin");

        airlines.get(7).setRating(4.3); // Lufthansa
        airlines.get(7).setBaggagePolicy("23kg checked, 8kg cabin");

        airlines.get(8).setRating(4.2); // Air France
        airlines.get(8).setBaggagePolicy("23kg checked, 12kg cabin");

        airlines.get(9).setRating(4.1); // KLM
        airlines.get(9).setBaggagePolicy("23kg checked, 12kg cabin");

        airlineRepository.saveAll(airlines);
        System.out.println("Created " + airlines.size() + " airlines");
    }

    private void initializeAirports() {
        if (airportRepository.count() > 0) {
            return; // Data already exists
        }

        List<Airport> airports = Arrays.asList(
            // Sri Lanka
            new Airport("CMB", "Bandaranaike International Airport", "Colombo", "Sri Lanka", 7.1808, 79.8841, "Asia/Colombo"),
            
            // Middle East Hub Airports
            new Airport("DXB", "Dubai International Airport", "Dubai", "UAE", 25.2532, 55.3657, "Asia/Dubai"),
            new Airport("DOH", "Hamad International Airport", "Doha", "Qatar", 25.2731, 51.6080, "Asia/Qatar"),
            new Airport("AUH", "Abu Dhabi International Airport", "Abu Dhabi", "UAE", 24.4330, 54.6511, "Asia/Dubai"),
            
            // Southeast Asia
            new Airport("SIN", "Singapore Changi Airport", "Singapore", "Singapore", 1.3644, 103.9915, "Asia/Singapore"),
            new Airport("KUL", "Kuala Lumpur International Airport", "Kuala Lumpur", "Malaysia", 2.7456, 101.7072, "Asia/Kuala_Lumpur"),
            new Airport("BKK", "Suvarnabhumi Airport", "Bangkok", "Thailand", 13.6900, 100.7501, "Asia/Bangkok"),
            new Airport("CGK", "Soekarno-Hatta International Airport", "Jakarta", "Indonesia", -6.1256, 106.6559, "Asia/Jakarta"),
            
            // Europe
            new Airport("LHR", "Heathrow Airport", "London", "United Kingdom", 51.4700, -0.4543, "Europe/London"),
            new Airport("CDG", "Charles de Gaulle Airport", "Paris", "France", 49.0097, 2.5479, "Europe/Paris"),
            new Airport("FRA", "Frankfurt Airport", "Frankfurt", "Germany", 50.0379, 8.5622, "Europe/Berlin"),
            new Airport("AMS", "Amsterdam Airport Schiphol", "Amsterdam", "Netherlands", 52.3105, 4.7683, "Europe/Amsterdam"),
            new Airport("IST", "Istanbul Airport", "Istanbul", "Turkey", 41.2619, 28.7414, "Europe/Istanbul"),
            new Airport("FCO", "Leonardo da Vinci International Airport", "Rome", "Italy", 41.8003, 12.2389, "Europe/Rome"),
            new Airport("MAD", "Adolfo Suárez Madrid-Barajas Airport", "Madrid", "Spain", 40.4719, -3.5626, "Europe/Madrid"),
            
            // North America
            new Airport("JFK", "John F. Kennedy International Airport", "New York", "United States", 40.6413, -73.7781, "America/New_York"),
            new Airport("LAX", "Los Angeles International Airport", "Los Angeles", "United States", 33.9425, -118.4081, "America/Los_Angeles"),
            new Airport("YYZ", "Toronto Pearson International Airport", "Toronto", "Canada", 43.6777, -79.6248, "America/Toronto"),
            
            // Asia Pacific
            new Airport("NRT", "Narita International Airport", "Tokyo", "Japan", 35.7719, 140.3929, "Asia/Tokyo"),
            new Airport("ICN", "Incheon International Airport", "Seoul", "South Korea", 37.4602, 126.4407, "Asia/Seoul"),
            new Airport("PEK", "Beijing Capital International Airport", "Beijing", "China", 40.0799, 116.6031, "Asia/Shanghai"),
            new Airport("HKG", "Hong Kong International Airport", "Hong Kong", "Hong Kong", 22.3080, 113.9185, "Asia/Hong_Kong"),
            new Airport("SYD", "Sydney Kingsford Smith Airport", "Sydney", "Australia", -33.9399, 151.1753, "Australia/Sydney"),
            new Airport("MEL", "Melbourne Airport", "Melbourne", "Australia", -37.6690, 144.8410, "Australia/Melbourne"),
            
            // India
            new Airport("BOM", "Chhatrapati Shivaji Maharaj International Airport", "Mumbai", "India", 19.0896, 72.8656, "Asia/Kolkata"),
            new Airport("DEL", "Indira Gandhi International Airport", "Delhi", "India", 28.5562, 77.1000, "Asia/Kolkata"),
            new Airport("BLR", "Kempegowda International Airport", "Bangalore", "India", 13.1986, 77.7066, "Asia/Kolkata"),
            new Airport("MAA", "Chennai International Airport", "Chennai", "India", 12.9941, 80.1709, "Asia/Kolkata"),
            new Airport("CCU", "Netaji Subhas Chandra Bose International Airport", "Kolkata", "India", 22.6550, 88.4467, "Asia/Kolkata")
        );

        airportRepository.saveAll(airports);
        System.out.println("Created " + airports.size() + " airports");
    }
}