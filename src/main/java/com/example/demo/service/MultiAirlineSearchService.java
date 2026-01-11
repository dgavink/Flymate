package com.example.demo.service;

import com.example.demo.dto.MultiCitySearchRequest;
import com.example.demo.dto.PriceComparisonResponse;
import com.example.demo.entity.*;
import com.example.demo.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class MultiAirlineSearchService {

    @Autowired
    private FlightRepository flightRepository;
    
    @Autowired
    private AirlineRepository airlineRepository;
    
    @Autowired
    private AirportRepository airportRepository;

    public PriceComparisonResponse searchMultiAirlineFlights(MultiCitySearchRequest request) {
        PriceComparisonResponse response = new PriceComparisonResponse();
        response.setSearchId(UUID.randomUUID().toString());
        
        List<PriceComparisonResponse.FlightOption> allOptions = new ArrayList<>();
        
        for (MultiCitySearchRequest.FlightSegmentRequest segment : request.getSegments()) {
            List<PriceComparisonResponse.FlightOption> segmentOptions = searchSegmentFlights(segment, request);
            allOptions.addAll(segmentOptions);
        }
        
        // Sort by price
        allOptions.sort(Comparator.comparing(PriceComparisonResponse.FlightOption::getPrice));
        
        response.setFlightOptions(allOptions);
        response.setPriceAnalysis(analyzePrices(allOptions));
        response.setAlternatives(findAlternatives(request, allOptions));
        response.setHasFlexibleOptions(request.getFlexibleDates() || request.getIncludeNearbyAirports());
        
        return response;
    }

    private List<PriceComparisonResponse.FlightOption> searchSegmentFlights(
            MultiCitySearchRequest.FlightSegmentRequest segment, 
            MultiCitySearchRequest request) {
        
        List<PriceComparisonResponse.FlightOption> options = new ArrayList<>();
        
        // Get base airports
        List<String> origins = getSearchAirports(segment.getOrigin(), request.getIncludeNearbyAirports(), request.getNearbyAirportRadius());
        List<String> destinations = getSearchAirports(segment.getDestination(), request.getIncludeNearbyAirports(), request.getNearbyAirportRadius());
        
        // Get date range
        List<LocalDate> searchDates = getSearchDates(segment.getDepartureDate(), request.getFlexibleDates(), request.getFlexibilityDays());
        
        for (String origin : origins) {
            for (String destination : destinations) {
                for (LocalDate date : searchDates) {
                    List<Flight> flights = findFlightsForRoute(origin, destination, date, request);
                    
                    for (Flight flight : flights) {
                        PriceComparisonResponse.FlightOption option = convertToFlightOption(flight, request);
                        if (option != null) {
                            options.add(option);
                        }
                    }
                }
            }
        }
        
        return options;
    }

    private List<String> getSearchAirports(String baseAirport, Boolean includeNearby, Double radius) {
        List<String> airports = new ArrayList<>();
        airports.add(baseAirport);
        
        if (includeNearby) {
            Optional<Airport> airport = airportRepository.findByAirportCode(baseAirport);
            if (airport.isPresent()) {
                List<Airport> nearbyAirports = airportRepository.findNearbyAirports(
                    airport.get().getLatitude(), 
                    airport.get().getLongitude(), 
                    radius
                );
                
                nearbyAirports.stream()
                    .map(Airport::getAirportCode)
                    .forEach(airports::add);
            }
        }
        
        return airports.stream().distinct().collect(Collectors.toList());
    }

    private List<LocalDate> getSearchDates(LocalDate baseDate, Boolean flexible, Integer flexibilityDays) {
        List<LocalDate> dates = new ArrayList<>();
        dates.add(baseDate);
        
        if (flexible && flexibilityDays != null) {
            for (int i = 1; i <= flexibilityDays; i++) {
                dates.add(baseDate.plusDays(i));
                dates.add(baseDate.minusDays(i));
            }
        }
        
        return dates.stream().distinct().sorted().collect(Collectors.toList());
    }

    private List<Flight> findFlightsForRoute(String origin, String destination, LocalDate date, MultiCitySearchRequest request) {
        LocalDateTime startOfDay = date.atStartOfDay();
        LocalDateTime endOfDay = date.atTime(23, 59, 59);
        
        List<Flight> flights = flightRepository.findByOriginAndDestinationAndDepartureTimeBetween(
            origin, destination, startOfDay, endOfDay
        );
        
        // Filter by preferred airlines if specified
        if (request.getPreferredAirlines() != null && !request.getPreferredAirlines().isEmpty()) {
            flights = flights.stream()
                .filter(flight -> request.getPreferredAirlines().contains(flight.getAirline()))
                .collect(Collectors.toList());
        }
        
        // Filter by max price if specified
        if (request.getMaxPrice() != null) {
            flights = flights.stream()
                .filter(flight -> flight.getPrice() <= request.getMaxPrice())
                .collect(Collectors.toList());
        }
        
        return flights;
    }

    private PriceComparisonResponse.FlightOption convertToFlightOption(Flight flight, MultiCitySearchRequest request) {
        PriceComparisonResponse.FlightOption option = new PriceComparisonResponse.FlightOption();
        
        option.setAirline(flight.getAirline());
        option.setFlightNumber(flight.getFlightNumber());
        option.setOrigin(flight.getOrigin());
        option.setDestination(flight.getDestination());
        option.setDepartureTime(flight.getDepartureTime());
        option.setArrivalTime(flight.getArrivalTime());
        option.setPrice(flight.getPrice());
        option.setCabinClass(request.getCabinClass().name());
        option.setAvailableSeats(flight.getAvailableSeats());
        option.setAircraftType(flight.getAircraftType());
        
        // Calculate duration
        long duration = ChronoUnit.MINUTES.between(flight.getDepartureTime(), flight.getArrivalTime());
        option.setDuration(duration);
        
        // Get airline info
        Optional<Airline> airline = airlineRepository.findByAirlineCode(flight.getAirline());
        if (airline.isPresent()) {
            option.setAirlineCode(airline.get().getAirlineCode());
            option.setAirlineLogo(airline.get().getLogoUrl());
            option.setAirlineRating(airline.get().getRating());
            option.setBaggageInfo(airline.get().getBaggagePolicy());
        }
        
        // For now, assume direct flights (no stops)
        option.setStops(0);
        option.setStopAirports(new ArrayList<>());
        
        // Default values
        option.setRefundable(false);
        option.setChangeable(true);
        
        return option;
    }

    private PriceComparisonResponse.PriceAnalysis analyzePrices(List<PriceComparisonResponse.FlightOption> options) {
        if (options.isEmpty()) {
            return new PriceComparisonResponse.PriceAnalysis();
        }
        
        PriceComparisonResponse.PriceAnalysis analysis = new PriceComparisonResponse.PriceAnalysis();
        
        List<Double> prices = options.stream()
            .map(PriceComparisonResponse.FlightOption::getPrice)
            .sorted()
            .collect(Collectors.toList());
        
        analysis.setLowestPrice(prices.get(0));
        analysis.setHighestPrice(prices.get(prices.size() - 1));
        analysis.setAveragePrice(prices.stream().mapToDouble(Double::doubleValue).average().orElse(0.0));
        
        // Calculate median
        if (prices.size() % 2 == 0) {
            analysis.setMedianPrice((prices.get(prices.size() / 2 - 1) + prices.get(prices.size() / 2)) / 2.0);
        } else {
            analysis.setMedianPrice(prices.get(prices.size() / 2));
        }
        
        analysis.setPriceRange(String.format("$%.2f - $%.2f", analysis.getLowestPrice(), analysis.getHighestPrice()));
        
        // Simple recommendation logic
        double lowestPrice = analysis.getLowestPrice();
        double averagePrice = analysis.getAveragePrice();
        
        if (lowestPrice < averagePrice * 0.8) {
            analysis.setRecommendation("Great deal! This is significantly below average price.");
            analysis.setGoodDeal(true);
        } else if (lowestPrice < averagePrice * 0.9) {
            analysis.setRecommendation("Good price, below average.");
            analysis.setGoodDeal(true);
        } else {
            analysis.setRecommendation("Average pricing. Consider flexible dates for better deals.");
            analysis.setGoodDeal(false);
        }
        
        analysis.setSavingsFromAverage(averagePrice - lowestPrice);
        
        return analysis;
    }

    private List<PriceComparisonResponse.AlternativeOption> findAlternatives(
            MultiCitySearchRequest request, 
            List<PriceComparisonResponse.FlightOption> mainOptions) {
        
        List<PriceComparisonResponse.AlternativeOption> alternatives = new ArrayList<>();
        
        // This is a simplified implementation
        // In a real system, you would search for actual alternatives
        
        if (!mainOptions.isEmpty()) {
            PriceComparisonResponse.AlternativeOption flexibleDateAlt = new PriceComparisonResponse.AlternativeOption();
            flexibleDateAlt.setType("FLEXIBLE_DATE");
            flexibleDateAlt.setDescription("Try dates +/- 3 days for potentially lower prices");
            flexibleDateAlt.setPriceDifference(-50.0); // Mock savings
            alternatives.add(flexibleDateAlt);
            
            PriceComparisonResponse.AlternativeOption nearbyAirportAlt = new PriceComparisonResponse.AlternativeOption();
            nearbyAirportAlt.setType("NEARBY_AIRPORT");
            nearbyAirportAlt.setDescription("Check nearby airports for additional options");
            nearbyAirportAlt.setPriceDifference(-25.0); // Mock savings
            alternatives.add(nearbyAirportAlt);
        }
        
        return alternatives;
    }
}