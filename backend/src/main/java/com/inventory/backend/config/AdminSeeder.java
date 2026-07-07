// config/AdminSeeder.java
package com.inventory.backend.config;

import com.inventory.backend.entity.Role;
import com.inventory.backend.entity.User;
import com.inventory.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class AdminSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @SuppressWarnings("null")
    @Override
    public void run(String... args) {
        if (userRepository.existsByEmail("admin@inventory.local")) {
            return; // sudah pernah di-seed, jangan duplikat
        }

        User admin = User.builder()
                .nama("Administrator")
                .email("admin@inventory.local")
                .password(passwordEncoder.encode("Admin123!"))
                .role(Role.ADMIN)
                .build();

        userRepository.save(admin);
        System.out.println("Admin default berhasil dibuat -- email: admin@inventory.local / password: Admin123!");
    }
}