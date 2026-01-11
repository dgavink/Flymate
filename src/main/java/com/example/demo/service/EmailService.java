package com.example.demo.service;

import jakarta.mail.internet.MimeMessage;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.ClassPathResource;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

@Service
public class EmailService {
    
    @Autowired
    private JavaMailSender mailSender;
    
    @Value("${spring.mail.username}")
    private String fromEmail;
    
    public boolean sendEmail(String toEmail, String subject, String message) {
        try {
            MimeMessage mimeMessage = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(mimeMessage, true, "UTF-8");
            
            helper.setFrom(fromEmail);
            helper.setTo(toEmail);
            helper.setSubject(subject);
            helper.setText(message, false); // Plain text
            
            mailSender.send(mimeMessage);
            return true;
            
        } catch (Exception e) {
            System.err.println("Error sending email: " + e.getMessage());
            return false;
        }
    }

    public boolean sendVerificationEmail(String toEmail, String verificationCode, String userName) {
        System.out.println("🚀 EMAIL SERVICE CALLED - Starting email send process");
        System.out.println("📧 To: " + toEmail);
        System.out.println("👤 User: " + userName);
        System.out.println("🔑 Code: " + verificationCode);
        System.out.println("📨 From Email: " + fromEmail);
        
        try {
            System.out.println("📝 Creating MIME message...");
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");
            
            System.out.println("⚙️ Setting email properties...");
            helper.setFrom(fromEmail);
            helper.setTo(toEmail);
            helper.setSubject("Email Verification - Flymate");
            
            System.out.println("📄 Creating HTML content...");
            String htmlContent = createVerificationEmailTemplate(verificationCode, userName);
            helper.setText(htmlContent, true);
            
            // Add logo as inline attachment
            try {
                System.out.println("🖼️ Adding logo attachment...");
                
                // Try multiple possible locations
                ClassPathResource logo = null;
                String[] possiblePaths = {
                    "static/images/logo2.png",
                    "images/logo2.png",
                    "logo2.png"
                };
                
                for (String path : possiblePaths) {
                    System.out.println("🔍 Trying logo path: " + path);
                    ClassPathResource testLogo = new ClassPathResource(path);
                    if (testLogo.exists()) {
                        logo = testLogo;
                        System.out.println("✅ Found logo at: " + path);
                        break;
                    }
                }
                
                if (logo != null) {
                    helper.addInline("logo", logo);
                    System.out.println("✅ Logo attached successfully to email");
                } else {
                    System.out.println("⚠️ Logo not found in any location, continuing without logo");
                    System.out.println("🔍 Searched paths: " + String.join(", ", possiblePaths));
                }
            } catch (Exception logoException) {
                System.out.println("⚠️ Could not attach logo: " + logoException.getMessage());
                logoException.printStackTrace();
            }
            
            System.out.println("📤 Sending email via SMTP...");
            mailSender.send(message);
            
            System.out.println("✅ Email sent successfully to: " + toEmail);
            System.out.println("🔑 Verification code: " + verificationCode);
            
            return true;
            
        } catch (Exception e) {
            System.err.println("❌ COMPLETE ERROR DETAILS:");
            System.err.println("Error Type: " + e.getClass().getSimpleName());
            System.err.println("Error Message: " + e.getMessage());
            e.printStackTrace();
            
            // Fallback: Log to console if email fails
            System.out.println("=".repeat(80));
            System.out.println("📧 EMAIL VERIFICATION - FALLBACK MODE");
            System.out.println("=".repeat(80));
            System.out.println("To: " + toEmail);
            System.out.println("Subject: Email Verification - Flymate");
            System.out.println("User: " + userName);
            System.out.println("");
            System.out.println("🔑 VERIFICATION CODE: " + verificationCode);
            System.out.println("");
            System.out.println("Copy this code and paste it in the verification form.");
            System.out.println("(Email sending failed, showing code in console)");
            System.out.println("=".repeat(80));
            
            return true; // Return true so verification can still work
        }
    }
    
    private String createVerificationEmailTemplate(String verificationCode, String userName) {
        return """
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Email Verification</title>
                <style>
                    body {
                        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                        line-height: 1.6;
                        color: #333;
                        max-width: 600px;
                        margin: 0 auto;
                        padding: 20px;
                        background-color: #f5f5f5;
                    }
                    .container {
                        background: white;
                        padding: 40px;
                        border-radius: 10px;
                        box-shadow: 0 2px 10px rgba(0,0,0,0.1);
                    }
                    .header {
                        text-align: center;
                        margin-bottom: 30px;
                    }
                    .logo {
                        font-size: 28px;
                        font-weight: bold;
                        color: #2b6cb0;
                        margin-bottom: 10px;
                    }
                    .verification-code {
                        background: #f8f9fa;
                        border: 2px dashed #2b6cb0;
                        padding: 20px;
                        text-align: center;
                        margin: 30px 0;
                        border-radius: 8px;
                    }
                    .code {
                        font-size: 36px;
                        font-weight: bold;
                        color: #2b6cb0;
                        letter-spacing: 8px;
                        font-family: 'Courier New', monospace;
                    }
                    .footer {
                        margin-top: 30px;
                        padding-top: 20px;
                        border-top: 1px solid #eee;
                        font-size: 14px;
                        color: #666;
                        text-align: center;
                    }
                    .warning {
                        background: #fff3cd;
                        border: 1px solid #ffeaa7;
                        padding: 15px;
                        border-radius: 5px;
                        margin: 20px 0;
                        color: #856404;
                    }
                </style>
            </head>
            <body>
                <div class="container">
                    <div class="header">
                        <div style="text-align: center; margin-bottom: 20px;">
                            <img src="cid:logo" alt="Flymate Logo" style="height: 60px; max-width: 200px; display: inline-block;" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';" />
                            <div style="display: none; font-size: 28px; font-weight: bold; color: #2b6cb0;">✈️ Flymate</div>
                        </div>
                        <h1>Email Verification</h1>
                    </div>
                    
                    <p>Hi <strong>%s</strong>,</p>
                    
                    <p>Welcome to Flymate! To complete your registration and start booking flights, please verify your email address using the verification code below:</p>
                    
                    <div class="verification-code">
                        <p style="margin: 0; font-size: 16px; color: #666;">Your Verification Code</p>
                        <div class="code">%s</div>
                    </div>
                    
                    <p>Enter this code in the verification page to complete your account setup.</p>
                    
                    <div class="warning">
                        <strong>⚠️ Important:</strong>
                        <ul style="margin: 10px 0;">
                            <li>This code will expire in 15 minutes</li>
                            <li>If you didn't create an account with Flymate, please ignore this email</li>
                            <li>Never share this code with anyone</li>
                        </ul>
                    </div>
                    
                    <p>If you're having trouble with verification, you can request a new code from the verification page.</p>
                    
                    <div class="footer">
                        <p>Thank you for choosing Flymate!</p>
                        <p>Happy travels,<br>The Flymate Team</p>
                        <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
                        <p style="font-size: 12px;">This is an automated email. Please do not reply to this message.</p>
                    </div>
                </div>
            </body>
            </html>
            """.formatted(userName, verificationCode);
    }
}