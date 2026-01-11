package com.example.demo.dto;

import java.time.LocalDateTime;
import java.util.List;

public class PriceComparisonResponse {
    private String searchId;
    private List<FlightOption> flightOptions;
    private PriceAnalysis priceAnalysis;
    private LocalDateTime searchTimestamp;
    private Boolean hasFlexibleOptions;
    private List<AlternativeOption> alternatives;

    public static class FlightOption {
        private String airline;
        private String airlineCode;
        private String airlineLogo;
        private String flightNumber;
        private String origin;
        private String destination;
        private LocalDateTime departureTime;
        private LocalDateTime arrivalTime;
        private Double price;
        private String cabinClass;
        private Integer availableSeats;
        private String aircraftType;
        private Long duration; // in minutes
        private Integer stops;
        private List<String> stopAirports;
        private String bookingUrl;
        private Double airlineRating;
        private String baggageInfo;
        private Boolean refundable;
        private Boolean changeable;

        // Constructors
        public FlightOption() {}

        // Getters and Setters
        public String getAirline() { return airline; }
        public void setAirline(String airline) { this.airline = airline; }

        public String getAirlineCode() { return airlineCode; }
        public void setAirlineCode(String airlineCode) { this.airlineCode = airlineCode; }

        public String getAirlineLogo() { return airlineLogo; }
        public void setAirlineLogo(String airlineLogo) { this.airlineLogo = airlineLogo; }

        public String getFlightNumber() { return flightNumber; }
        public void setFlightNumber(String flightNumber) { this.flightNumber = flightNumber; }

        public String getOrigin() { return origin; }
        public void setOrigin(String origin) { this.origin = origin; }

        public String getDestination() { return destination; }
        public void setDestination(String destination) { this.destination = destination; }

        public LocalDateTime getDepartureTime() { return departureTime; }
        public void setDepartureTime(LocalDateTime departureTime) { this.departureTime = departureTime; }

        public LocalDateTime getArrivalTime() { return arrivalTime; }
        public void setArrivalTime(LocalDateTime arrivalTime) { this.arrivalTime = arrivalTime; }

        public Double getPrice() { return price; }
        public void setPrice(Double price) { this.price = price; }

        public String getCabinClass() { return cabinClass; }
        public void setCabinClass(String cabinClass) { this.cabinClass = cabinClass; }

        public Integer getAvailableSeats() { return availableSeats; }
        public void setAvailableSeats(Integer availableSeats) { this.availableSeats = availableSeats; }

        public String getAircraftType() { return aircraftType; }
        public void setAircraftType(String aircraftType) { this.aircraftType = aircraftType; }

        public Long getDuration() { return duration; }
        public void setDuration(Long duration) { this.duration = duration; }

        public Integer getStops() { return stops; }
        public void setStops(Integer stops) { this.stops = stops; }

        public List<String> getStopAirports() { return stopAirports; }
        public void setStopAirports(List<String> stopAirports) { this.stopAirports = stopAirports; }

        public String getBookingUrl() { return bookingUrl; }
        public void setBookingUrl(String bookingUrl) { this.bookingUrl = bookingUrl; }

        public Double getAirlineRating() { return airlineRating; }
        public void setAirlineRating(Double airlineRating) { this.airlineRating = airlineRating; }

        public String getBaggageInfo() { return baggageInfo; }
        public void setBaggageInfo(String baggageInfo) { this.baggageInfo = baggageInfo; }

        public Boolean getRefundable() { return refundable; }
        public void setRefundable(Boolean refundable) { this.refundable = refundable; }

        public Boolean getChangeable() { return changeable; }
        public void setChangeable(Boolean changeable) { this.changeable = changeable; }
    }

    public static class PriceAnalysis {
        private Double lowestPrice;
        private Double highestPrice;
        private Double averagePrice;
        private Double medianPrice;
        private String priceRange;
        private String recommendation;
        private Boolean goodDeal;
        private Double savingsFromAverage;
        private List<PriceTrend> priceTrends;

        // Constructors and getters/setters
        public PriceAnalysis() {}

        public Double getLowestPrice() { return lowestPrice; }
        public void setLowestPrice(Double lowestPrice) { this.lowestPrice = lowestPrice; }

        public Double getHighestPrice() { return highestPrice; }
        public void setHighestPrice(Double highestPrice) { this.highestPrice = highestPrice; }

        public Double getAveragePrice() { return averagePrice; }
        public void setAveragePrice(Double averagePrice) { this.averagePrice = averagePrice; }

        public Double getMedianPrice() { return medianPrice; }
        public void setMedianPrice(Double medianPrice) { this.medianPrice = medianPrice; }

        public String getPriceRange() { return priceRange; }
        public void setPriceRange(String priceRange) { this.priceRange = priceRange; }

        public String getRecommendation() { return recommendation; }
        public void setRecommendation(String recommendation) { this.recommendation = recommendation; }

        public Boolean getGoodDeal() { return goodDeal; }
        public void setGoodDeal(Boolean goodDeal) { this.goodDeal = goodDeal; }

        public Double getSavingsFromAverage() { return savingsFromAverage; }
        public void setSavingsFromAverage(Double savingsFromAverage) { this.savingsFromAverage = savingsFromAverage; }

        public List<PriceTrend> getPriceTrends() { return priceTrends; }
        public void setPriceTrends(List<PriceTrend> priceTrends) { this.priceTrends = priceTrends; }
    }

    public static class PriceTrend {
        private String date;
        private Double price;
        private String trend; // UP, DOWN, STABLE

        public PriceTrend() {}
        public PriceTrend(String date, Double price, String trend) {
            this.date = date;
            this.price = price;
            this.trend = trend;
        }

        public String getDate() { return date; }
        public void setDate(String date) { this.date = date; }

        public Double getPrice() { return price; }
        public void setPrice(Double price) { this.price = price; }

        public String getTrend() { return trend; }
        public void setTrend(String trend) { this.trend = trend; }
    }

    public static class AlternativeOption {
        private String type; // FLEXIBLE_DATE, NEARBY_AIRPORT, DIFFERENT_AIRLINE
        private String description;
        private Double priceDifference;
        private FlightOption flightOption;

        public AlternativeOption() {}

        public String getType() { return type; }
        public void setType(String type) { this.type = type; }

        public String getDescription() { return description; }
        public void setDescription(String description) { this.description = description; }

        public Double getPriceDifference() { return priceDifference; }
        public void setPriceDifference(Double priceDifference) { this.priceDifference = priceDifference; }

        public FlightOption getFlightOption() { return flightOption; }
        public void setFlightOption(FlightOption flightOption) { this.flightOption = flightOption; }
    }

    // Constructors
    public PriceComparisonResponse() {
        this.searchTimestamp = LocalDateTime.now();
    }

    // Getters and Setters
    public String getSearchId() { return searchId; }
    public void setSearchId(String searchId) { this.searchId = searchId; }

    public List<FlightOption> getFlightOptions() { return flightOptions; }
    public void setFlightOptions(List<FlightOption> flightOptions) { this.flightOptions = flightOptions; }

    public PriceAnalysis getPriceAnalysis() { return priceAnalysis; }
    public void setPriceAnalysis(PriceAnalysis priceAnalysis) { this.priceAnalysis = priceAnalysis; }

    public LocalDateTime getSearchTimestamp() { return searchTimestamp; }
    public void setSearchTimestamp(LocalDateTime searchTimestamp) { this.searchTimestamp = searchTimestamp; }

    public Boolean getHasFlexibleOptions() { return hasFlexibleOptions; }
    public void setHasFlexibleOptions(Boolean hasFlexibleOptions) { this.hasFlexibleOptions = hasFlexibleOptions; }

    public List<AlternativeOption> getAlternatives() { return alternatives; }
    public void setAlternatives(List<AlternativeOption> alternatives) { this.alternatives = alternatives; }
}