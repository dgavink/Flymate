package com.example.demo.controller;

import com.example.demo.dto.PaymentRequest;
import com.example.demo.dto.PaymentResponse;
import com.example.demo.entity.Booking;
import com.example.demo.entity.Flight;
import com.example.demo.entity.Passenger;
import com.example.demo.entity.Payment;
import com.example.demo.service.BookingService;
import com.example.demo.service.FlightService;
import com.example.demo.service.PaymentService;
import com.stripe.exception.StripeException;
import com.stripe.model.PaymentIntent;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.util.Map;

@RestController
@RequestMapping("/api/payments")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:8082"})
public class PaymentController {

    @Autowired
    private PaymentService paymentService;

    @Autowired
    private BookingService bookingService;

    @Autowired
    private FlightService flightService;

    @Value("${stripe.publishable.key}")
    private String stripePublishableKey;

    @PostMapping("/create-payment-intent")
    public ResponseEntity<PaymentResponse> createPaymentIntent(@Valid @RequestBody PaymentRequest paymentRequest) {
        try {
            Flight flight = flightService.getFlightById(paymentRequest.getFlightId())
                    .orElseThrow(() -> new RuntimeException("Flight not found"));

            Passenger passenger = new Passenger(
                    paymentRequest.getPassenger().getFirstName(),
                    paymentRequest.getPassenger().getLastName(),
                    paymentRequest.getPassenger().getEmail(),
                    paymentRequest.getPassenger().getPhone(),
                    paymentRequest.getPassenger().getPassportNumber()
            );

            Booking booking = bookingService.createPendingBooking(flight, passenger, paymentRequest.getSeatNumber());

            PaymentIntent intent = paymentService.createPaymentIntent(
                    paymentRequest.getAmount(),
                    paymentRequest.getCurrency(),
                    booking.getBookingReference()
            );

            paymentService.savePayment(booking, intent.getId(), paymentRequest.getAmount(), paymentRequest.getCurrency());

            PaymentResponse response = new PaymentResponse(intent.getId(), intent.getClientSecret(), intent.getStatus());
            response.setBookingReference(booking.getBookingReference());

            return ResponseEntity.ok(response);

        } catch (Exception e) {
            PaymentResponse errorResponse = new PaymentResponse();
            errorResponse.setMessage("Error creating payment intent: " + e.getMessage());
            return ResponseEntity.badRequest().body(errorResponse);
        }
    }

    @PostMapping("/confirm-payment")
    public ResponseEntity<PaymentResponse> confirmPayment(@RequestParam String paymentIntentId) {
        try {
            PaymentIntent intent = paymentService.retrievePaymentIntent(paymentIntentId);
            
            if ("succeeded".equals(intent.getStatus())) {
                Payment payment = paymentService.updatePaymentStatus(paymentIntentId, Payment.PaymentStatus.SUCCEEDED);
                
                Booking booking = payment.getBooking();
                booking.setStatus(Booking.BookingStatus.CONFIRMED);
                bookingService.updateBooking(booking);

                PaymentResponse response = new PaymentResponse();
                response.setPaymentIntentId(paymentIntentId);
                response.setStatus(intent.getStatus());
                response.setBookingReference(booking.getBookingReference());
                response.setMessage("Payment confirmed successfully");

                return ResponseEntity.ok(response);
            } else {
                PaymentResponse response = new PaymentResponse();
                response.setPaymentIntentId(paymentIntentId);
                response.setStatus(intent.getStatus());
                response.setMessage("Payment not successful");
                return ResponseEntity.badRequest().body(response);
            }

        } catch (Exception e) {
            PaymentResponse errorResponse = new PaymentResponse();
            errorResponse.setMessage("Error confirming payment: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse);
        }
    }

    @GetMapping("/config")
    public ResponseEntity<Map<String, String>> getStripeConfig() {
        return ResponseEntity.ok(Map.of("publishableKey", stripePublishableKey));
    }
}