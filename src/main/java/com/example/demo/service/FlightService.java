package com.example.demo.service;

import com.example.demo.entity.Flight;
import com.example.demo.repository.FlightRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class FlightService {

    @Autowired
    private FlightRepository flightRepository;

    public List<Flight> getAllFlights() {
        return flightRepository.findAll();
    }

    public Optional<Flight> getFlightById(Long id) {
        return flightRepository.findById(id);
    }

    public List<Flight> searchFlights(String origin, String destination, LocalDateTime departureDate) {
        return flightRepository.findAvailableFlights(origin, destination, departureDate);
    }

    public List<String> getAllOrigins() {
        return flightRepository.findAllOrigins();
    }

    public List<String> getAllDestinations() {
        return flightRepository.findAllDestinations();
    }

    public Flight saveFlight(Flight flight) {
        return flightRepository.save(flight);
    }

    public boolean updateAvailableSeats(Long flightId, int seatsToBook) {
        Optional<Flight> flightOpt = flightRepository.findById(flightId);
        if (flightOpt.isPresent()) {
            Flight flight = flightOpt.get();
            if (flight.getAvailableSeats() >= seatsToBook) {
                flight.setAvailableSeats(flight.getAvailableSeats() - seatsToBook);
                flightRepository.save(flight);
                return true;
            }
        }
        return false;
    }
}