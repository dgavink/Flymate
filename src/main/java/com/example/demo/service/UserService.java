package com.example.demo.service;

import com.example.demo.dto.AuthResponse;
import com.example.demo.dto.LoginRequest;
import com.example.demo.dto.SignupRequest;
import com.example.demo.entity.User;
import com.example.demo.repository.UserRepository;
import com.example.demo.service.EmailVerificationService;
import com.example.demo.util.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class UserService {
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private PasswordEncoder passwordEncoder;
    
    @Autowired
    private JwtUtil jwtUtil;
    
    @Autowired
    private EmailVerificationService emailVerificationService;
    
    public AuthResponse signup(SignupRequest signupRequest) {
        try {
            // Check if user already exists
            if (userRepository.existsByEmail(signupRequest.getEmail())) {
                return new AuthResponse(false, "User with this email already exists");
            }
            
            // Create new user
            User user = new User();
            user.setFirstName(signupRequest.getFirstName());
            user.setLastName(signupRequest.getLastName());
            user.setEmail(signupRequest.getEmail());
            // Encrypt the password using BCrypt
            user.setPassword(passwordEncoder.encode(signupRequest.getPassword()));
            user.setPhoneNumber(signupRequest.getPhoneNumber());
            
            User savedUser = userRepository.save(user);
            System.out.println("✅ User saved successfully: " + savedUser.getEmail());
            
            // Send verification email
            System.out.println("📧 Attempting to send verification email to: " + savedUser.getEmail());
            boolean emailSent = emailVerificationService.sendVerificationCode(savedUser.getEmail());
            System.out.println("📨 Email service returned: " + emailSent);
            
            if (!emailSent) {
                return new AuthResponse(false, "Registration failed: Could not send verification email");
            }
            
            // Return response without tokens (user needs to verify email first)
            return new AuthResponse(
                savedUser.getId(),
                savedUser.getFirstName(),
                savedUser.getLastName(),
                savedUser.getEmail(),
                "Registration successful. Please check your email for verification code.",
                true
            );
            
        } catch (Exception e) {
            return new AuthResponse(false, "Registration failed: " + e.getMessage());
        }
    }
    
    public AuthResponse login(LoginRequest loginRequest) {
        try {
            Optional<User> userOptional = userRepository.findByEmailAndIsActive(
                loginRequest.getEmail(), true
            );
            
            if (userOptional.isEmpty()) {
                return new AuthResponse(false, "User not found");
            }
            
            User user = userOptional.get();
            
            // Verify password using BCrypt
            if (!passwordEncoder.matches(loginRequest.getPassword(), user.getPassword())) {
                return new AuthResponse(false, "Invalid credentials");
            }
            
            // Check if email is verified
            if (!Boolean.TRUE.equals(user.getEmailVerified())) {
                return new AuthResponse(false, "Please verify your email before logging in");
            }
            
            // Generate JWT tokens
            String token = jwtUtil.generateToken(user.getId(), user.getEmail());
            String refreshToken = jwtUtil.generateRefreshToken(user.getId(), user.getEmail());
            
            return new AuthResponse(
                user.getId(),
                user.getFirstName(),
                user.getLastName(),
                user.getEmail(),
                "Login successful",
                true,
                token,
                refreshToken
            );
            
        } catch (Exception e) {
            return new AuthResponse(false, "Login failed: " + e.getMessage());
        }
    }
    
    public Optional<User> findById(Long userId) {
        return userRepository.findById(userId);
    }
    
    public Optional<User> findByEmail(String email) {
        return userRepository.findByEmail(email);
    }
}