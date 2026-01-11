package com.example.demo.service;

import com.example.demo.entity.EmailVerification;
import com.example.demo.entity.User;
import com.example.demo.repository.EmailVerificationRepository;
import com.example.demo.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.security.SecureRandom;
import java.time.LocalDateTime;
import java.util.Optional;

@Service
public class EmailVerificationService {
    
    @Autowired
    private EmailVerificationRepository emailVerificationRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private EmailService emailService;
    
    private final SecureRandom random = new SecureRandom();
    
    @Transactional
    public boolean sendVerificationCode(String email) {
        try {
            // Find user by email
            Optional<User> userOptional = userRepository.findByEmail(email);
            if (userOptional.isEmpty()) {
                return false;
            }
            
            User user = userOptional.get();
            
            // If already verified, return true
            if (Boolean.TRUE.equals(user.getEmailVerified())) {
                return true;
            }
            
            // Delete any existing verification codes for this email
            emailVerificationRepository.deleteByEmail(email);
            
            // Generate new 6-digit code
            String verificationCode = generateVerificationCode();
            
            // Create new verification record
            EmailVerification verification = new EmailVerification(email, verificationCode);
            emailVerificationRepository.save(verification);
            
            // Send email
            boolean emailSent = emailService.sendVerificationEmail(email, verificationCode, user.getFirstName());
            
            if (!emailSent) {
                // If email failed, delete the verification record
                emailVerificationRepository.delete(verification);
                return false;
            }
            
            return true;
            
        } catch (Exception e) {
            System.err.println("Failed to send verification code: " + e.getMessage());
            return false;
        }
    }
    
    @Transactional
    public VerificationResult verifyCode(String email, String code) {
        try {
            // Find verification record
            Optional<EmailVerification> verificationOptional = 
                emailVerificationRepository.findByEmailAndVerificationCodeAndVerifiedFalse(email, code);
            
            if (verificationOptional.isEmpty()) {
                return new VerificationResult(false, "Invalid verification code");
            }
            
            EmailVerification verification = verificationOptional.get();
            
            // Check if expired
            if (verification.isExpired()) {
                return new VerificationResult(false, "Verification code has expired");
            }
            
            // Check attempts limit
            if (verification.getAttempts() >= 5) {
                return new VerificationResult(false, "Too many attempts. Please request a new code");
            }
            
            // Increment attempts
            verification.incrementAttempts();
            
            // Check if code matches
            if (!verification.getVerificationCode().equals(code)) {
                emailVerificationRepository.save(verification);
                return new VerificationResult(false, "Invalid verification code");
            }
            
            // Mark as verified
            verification.setVerified(true);
            emailVerificationRepository.save(verification);
            
            // Update user email verification status
            Optional<User> userOptional = userRepository.findByEmail(email);
            if (userOptional.isPresent()) {
                User user = userOptional.get();
                user.setEmailVerified(true);
                userRepository.save(user);
            }
            
            return new VerificationResult(true, "Email verified successfully");
            
        } catch (Exception e) {
            System.err.println("Failed to verify code: " + e.getMessage());
            return new VerificationResult(false, "Verification failed. Please try again");
        }
    }
    
    public boolean isEmailVerified(String email) {
        Optional<User> userOptional = userRepository.findByEmail(email);
        return userOptional.isPresent() && Boolean.TRUE.equals(userOptional.get().getEmailVerified());
    }
    
    @Transactional
    public boolean resendVerificationCode(String email) {
        // Check if user exists and is not already verified
        Optional<User> userOptional = userRepository.findByEmail(email);
        if (userOptional.isEmpty() || Boolean.TRUE.equals(userOptional.get().getEmailVerified())) {
            return false;
        }
        
        // Check if there's a recent code (within 1 minute)
        Optional<EmailVerification> recentVerification = 
            emailVerificationRepository.findFirstByEmailAndVerifiedFalseOrderByCreatedAtDesc(email);
        
        if (recentVerification.isPresent()) {
            LocalDateTime oneMinuteAgo = LocalDateTime.now().minusMinutes(1);
            if (recentVerification.get().getCreatedAt().isAfter(oneMinuteAgo)) {
                return false; // Too soon to resend
            }
        }
        
        return sendVerificationCode(email);
    }
    
    private String generateVerificationCode() {
        return String.format("%06d", random.nextInt(1000000));
    }
    
    // Clean up expired verification codes (can be called by a scheduled task)
    @Transactional
    public void cleanupExpiredCodes() {
        emailVerificationRepository.deleteByExpiresAtBefore(LocalDateTime.now());
    }
    
    public static class VerificationResult {
        private final boolean success;
        private final String message;
        
        public VerificationResult(boolean success, String message) {
            this.success = success;
            this.message = message;
        }
        
        public boolean isSuccess() {
            return success;
        }
        
        public String getMessage() {
            return message;
        }
    }
}