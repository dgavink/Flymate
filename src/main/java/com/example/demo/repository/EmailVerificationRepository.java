package com.example.demo.repository;

import com.example.demo.entity.EmailVerification;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface EmailVerificationRepository extends JpaRepository<EmailVerification, Long> {
    
    Optional<EmailVerification> findByEmailAndVerificationCodeAndVerifiedFalse(String email, String verificationCode);
    
    Optional<EmailVerification> findFirstByEmailAndVerifiedFalseOrderByCreatedAtDesc(String email);
    
    List<EmailVerification> findByEmailAndVerifiedFalse(String email);
    
    @Query("SELECT ev FROM EmailVerification ev WHERE ev.email = :email AND ev.verified = false AND ev.expiresAt > :now")
    Optional<EmailVerification> findValidVerificationByEmail(@Param("email") String email, @Param("now") LocalDateTime now);
    
    void deleteByEmail(String email);
    
    void deleteByExpiresAtBefore(LocalDateTime expiryTime);
}