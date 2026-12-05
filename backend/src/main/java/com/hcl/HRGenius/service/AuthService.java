package com.hcl.HRGenius.service;

import com.hcl.HRGenius.entity.AdminUser;
import com.hcl.HRGenius.repository.AdminUserRepository;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class AuthService {

    private final AdminUserRepository adminUserRepository;

    private final BCryptPasswordEncoder passwordEncoder =
            new BCryptPasswordEncoder();


    public AuthService(
            AdminUserRepository adminUserRepository
    ) {
        this.adminUserRepository = adminUserRepository;
    }


    // =========================================================
    // LOGIN
    // =========================================================

    public Optional<AdminUser> authenticate(
            String email,
            String password
    ) {

        Optional<AdminUser> user =
                adminUserRepository.findByEmail(email);


        if (user.isEmpty()) {

            return Optional.empty();

        }


        AdminUser adminUser = user.get();


        boolean passwordMatches =
                passwordEncoder.matches(
                        password,
                        adminUser.getPassword()
                );


        if (!passwordMatches) {

            return Optional.empty();

        }


        return Optional.of(adminUser);
    }


    // =========================================================
    // CREATE ACCOUNT
    // =========================================================

    public AdminUser register(
            String email,
            String password,
            String name
    ) {

        // Check whether email already exists

        Optional<AdminUser> existingUser =
                adminUserRepository.findByEmail(email);


        if (existingUser.isPresent()) {

            throw new RuntimeException(
                    "An account with this email already exists."
            );

        }


        // Create new user

        AdminUser newUser =
                new AdminUser();


        newUser.setEmail(email);

        newUser.setPassword(
                passwordEncoder.encode(password)
        );

        newUser.setName(name);

        newUser.setRole("ADMIN");


        // Save to MySQL

        return adminUserRepository.save(newUser);
    }

}