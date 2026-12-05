package com.hcl.HRGenius.controller;

import com.hcl.HRGenius.entity.AdminUser;
import com.hcl.HRGenius.service.AuthService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:4200")
public class AuthController {

    private final AuthService authService;


    public AuthController(
            AuthService authService
    ) {
        this.authService = authService;
    }


    // =========================================================
    // LOGIN
    // =========================================================

    @PostMapping("/login")
    public ResponseEntity<?> login(
            @RequestBody LoginRequest request
    ) {

        if (
                request.getEmail() == null ||
                request.getEmail().trim().isEmpty() ||
                request.getPassword() == null ||
                request.getPassword().isEmpty()
        ) {

            return ResponseEntity
                    .badRequest()
                    .body("Email and password are required.");
        }


        Optional<AdminUser> authenticatedUser =
                authService.authenticate(
                        request.getEmail().trim(),
                        request.getPassword()
                );


        if (authenticatedUser.isEmpty()) {

            return ResponseEntity
                    .status(HttpStatus.UNAUTHORIZED)
                    .body("Invalid email or password.");
        }


        AdminUser user =
                authenticatedUser.get();


        return ResponseEntity.ok(
                createUserResponse(user)
        );
    }


    // =========================================================
    // CREATE ACCOUNT
    // =========================================================

    @PostMapping("/register")
    public ResponseEntity<?> register(
            @RequestBody RegisterRequest request
    ) {

        // Check name

        if (
                request.getName() == null ||
                request.getName().trim().isEmpty()
        ) {

            return ResponseEntity
                    .badRequest()
                    .body("Name is required.");
        }


        // Check email

        if (
                request.getEmail() == null ||
                request.getEmail().trim().isEmpty()
        ) {

            return ResponseEntity
                    .badRequest()
                    .body("Email is required.");
        }


        // Check password

        if (
                request.getPassword() == null ||
                request.getPassword().isEmpty()
        ) {

            return ResponseEntity
                    .badRequest()
                    .body("Password is required.");
        }


        // Minimum password length

        if (
                request.getPassword().length() < 6
        ) {

            return ResponseEntity
                    .badRequest()
                    .body(
                            "Password must be at least 6 characters."
                    );
        }


        try {

            AdminUser newUser =
                    authService.register(
                            request.getEmail().trim(),
                            request.getPassword(),
                            request.getName().trim()
                    );


            return ResponseEntity
                    .status(HttpStatus.CREATED)
                    .body(
                            createUserResponse(newUser)
                    );

        }

        catch (RuntimeException exception) {

            return ResponseEntity
                    .status(HttpStatus.CONFLICT)
                    .body(
                            exception.getMessage()
                    );
        }
    }


    // =========================================================
    // USER RESPONSE
    // =========================================================

    private Map<String, Object> createUserResponse(
            AdminUser user
    ) {

        Map<String, Object> response =
                new HashMap<>();


        response.put(
                "id",
                user.getId()
        );


        response.put(
                "email",
                user.getEmail()
        );


        response.put(
                "name",
                user.getName()
        );


        response.put(
                "role",
                user.getRole()
        );


        return response;
    }


    // =========================================================
    // LOGIN REQUEST
    // =========================================================

    public static class LoginRequest {

        private String email;

        private String password;


        public LoginRequest() {
        }


        public String getEmail() {

            return email;
        }


        public void setEmail(
                String email
        ) {

            this.email = email;
        }


        public String getPassword() {

            return password;
        }


        public void setPassword(
                String password
        ) {

            this.password = password;
        }
    }


    // =========================================================
    // REGISTER REQUEST
    // =========================================================

    public static class RegisterRequest {

        private String name;

        private String email;

        private String password;


        public RegisterRequest() {
        }


        public String getName() {

            return name;
        }


        public void setName(
                String name
        ) {

            this.name = name;
        }


        public String getEmail() {

            return email;
        }


        public void setEmail(
                String email
        ) {

            this.email = email;
        }


        public String getPassword() {

            return password;
        }


        public void setPassword(
                String password
        ) {

            this.password = password;
        }
    }
}