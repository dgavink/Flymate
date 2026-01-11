package com.example.demo.controller;

import com.example.demo.dto.AuthResponse;
import com.example.demo.dto.LoginRequest;
import com.example.demo.dto.SignupRequest;
import com.example.demo.entity.User;
import com.example.demo.service.EmailVerificationService;
import com.example.demo.service.UserService;
import com.example.demo.util.JwtUtil;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:3000")
public class AuthController {
    
    @Autowired
    private UserService userService;
    
    @Autowired
    private JwtUtil jwtUtil;
    
    @Autowired
    private EmailVerificationService emailVerificationService;
    
    @PostMapping("/signup")
    public ResponseEntity<AuthResponse> signup(@Valid @RequestBody SignupRequest signupRequest) {
        AuthResponse response = userService.signup(signupRequest);
        
        if (response.isSuccess()) {
            return ResponseEntity.ok(response);
        } else {
            return ResponseEntity.badRequest().body(response);
        }
    }
    
    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody LoginRequest loginRequest) {
        AuthResponse response = userService.login(loginRequest);
        
        if (response.isSuccess()) {
            return ResponseEntity.ok(response);
        } else {
            return ResponseEntity.badRequest().body(response);
        }
    }
    
    @PostMapping("/logout")
    public ResponseEntity<AuthResponse> logout() {
        // In a real application, you would invalidate the session/token here
        return ResponseEntity.ok(new AuthResponse(true, "Logged out successfully"));
    }
    
    @GetMapping("/profile/{userId}")
    public ResponseEntity<AuthResponse> getProfile(@PathVariable Long userId) {
        return userService.findById(userId)
            .map(user -> ResponseEntity.ok(new AuthResponse(
                user.getId(),
                user.getFirstName(),
                user.getLastName(),
                user.getEmail(),
                "Profile retrieved successfully",
                true
            )))
            .orElse(ResponseEntity.notFound().build());
    }
    
    @PostMapping("/refresh")
    public ResponseEntity<AuthResponse> refreshToken(@RequestBody Map<String, String> request) {
        String refreshToken = request.get("refreshToken");
        
        if (refreshToken == null || !jwtUtil.validateToken(refreshToken) || !jwtUtil.isRefreshToken(refreshToken)) {
            return ResponseEntity.badRequest().body(new AuthResponse(false, "Invalid refresh token"));
        }
        
        try {
            Long userId = jwtUtil.getUserIdFromToken(refreshToken);
            
            Optional<User> userOptional = userService.findById(userId);
            if (userOptional.isEmpty()) {
                return ResponseEntity.badRequest().body(new AuthResponse(false, "User not found"));
            }
            
            User user = userOptional.get();
            
            // Generate new tokens
            String newToken = jwtUtil.generateToken(user.getId(), user.getEmail());
            String newRefreshToken = jwtUtil.generateRefreshToken(user.getId(), user.getEmail());
            
            return ResponseEntity.ok(new AuthResponse(
                user.getId(),
                user.getFirstName(),
                user.getLastName(),
                user.getEmail(),
                "Token refreshed successfully",
                true,
                newToken,
                newRefreshToken
            ));
            
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(new AuthResponse(false, "Token refresh failed"));
        }
    }
    
    @PostMapping("/verify-email")
    public ResponseEntity<AuthResponse> verifyEmail(@RequestBody Map<String, String> request) {
        String email = request.get("email");
        String code = request.get("code");
        
        if (email == null || code == null) {
            return ResponseEntity.badRequest().body(new AuthResponse(false, "Email and verification code are required"));
        }
        
        EmailVerificationService.VerificationResult result = emailVerificationService.verifyCode(email, code);
        
        if (result.isSuccess()) {
            // Generate JWT tokens for the verified user
            Optional<User> userOptional = userService.findByEmail(email);
            if (userOptional.isPresent()) {
                User user = userOptional.get();
                String token = jwtUtil.generateToken(user.getId(), user.getEmail());
                String refreshToken = jwtUtil.generateRefreshToken(user.getId(), user.getEmail());
                
                return ResponseEntity.ok(new AuthResponse(
                    user.getId(),
                    user.getFirstName(),
                    user.getLastName(),
                    user.getEmail(),
                    result.getMessage(),
                    true,
                    token,
                    refreshToken
                ));
            }
        }
        
        return ResponseEntity.badRequest().body(new AuthResponse(false, result.getMessage()));
    }
    
    @PostMapping("/resend-verification")
    public ResponseEntity<AuthResponse> resendVerification(@RequestBody Map<String, String> request) {
        String email = request.get("email");
        
        if (email == null) {
            return ResponseEntity.badRequest().body(new AuthResponse(false, "Email is required"));
        }
        
        boolean sent = emailVerificationService.resendVerificationCode(email);
        
        if (sent) {
            return ResponseEntity.ok(new AuthResponse(true, "Verification code sent successfully"));
        } else {
            return ResponseEntity.badRequest().body(new AuthResponse(false, "Failed to send verification code. Please try again later."));
        }
    }
    
    @PostMapping("/check-verification-status")
    public ResponseEntity<AuthResponse> checkVerificationStatus(@RequestBody Map<String, String> request) {
        String email = request.get("email");
        
        if (email == null) {
            return ResponseEntity.badRequest().body(new AuthResponse(false, "Email is required"));
        }
        
        boolean isVerified = emailVerificationService.isEmailVerified(email);
        
        if (isVerified) {
            return ResponseEntity.ok(new AuthResponse(true, "Email is verified"));
        } else {
            return ResponseEntity.ok(new AuthResponse(false, "Email is not verified"));
        }
    }
    
    // Test endpoint for development
    @PostMapping("/test-verification")
    public ResponseEntity<AuthResponse> testVerification(@RequestBody Map<String, String> request) {
        String email = request.get("email");
        
        if (email == null) {
            return ResponseEntity.badRequest().body(new AuthResponse(false, "Email is required"));
        }
        
        boolean sent = emailVerificationService.sendVerificationCode(email);
        
        if (sent) {
            return ResponseEntity.ok(new AuthResponse(true, "Test verification code sent to console"));
        } else {
            return ResponseEntity.badRequest().body(new AuthResponse(false, "Failed to send test verification code"));
        }
    }
}