package com.hcl.HRGenius.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

import com.hcl.HRGenius.entity.AdminUser;
import com.hcl.HRGenius.repository.AdminUserRepository;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner createAdminUser(
            AdminUserRepository adminUserRepository
    ) {

        return args -> {

            if (
                    adminUserRepository
                            .findByEmail("admin@hrgenius.com")
                            .isEmpty()
            ) {

                BCryptPasswordEncoder passwordEncoder =
                        new BCryptPasswordEncoder();

                AdminUser adminUser = new AdminUser();

                adminUser.setEmail("admin@hrgenius.com");

                adminUser.setPassword(
                        passwordEncoder.encode("Admin@123")
                );

                adminUser.setName("HR Genius Admin");

                adminUser.setRole("ADMIN");

                adminUserRepository.save(adminUser);

                System.out.println(
                        "===================================="
                );

                System.out.println(
                        "HR Genius admin user created."
                );

                System.out.println(
                        "Email: admin@hrgenius.com"
                );

                System.out.println(
                        "===================================="
                );
            }
        };
    }
}