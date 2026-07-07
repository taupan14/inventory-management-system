// service/impl/AuthServiceImpl.java
package com.inventory.backend.service.impl;

import com.inventory.backend.dto.auth.AuthResponse;
import com.inventory.backend.dto.auth.LoginRequest;
import com.inventory.backend.dto.auth.RegisterRequest;
import com.inventory.backend.entity.Role;
import com.inventory.backend.entity.User;
import com.inventory.backend.exception.DuplicateResourceException;
import com.inventory.backend.repository.UserRepository;
// import com.inventory.backend.security.CustomUserDetails;
import com.inventory.backend.security.JwtService;
import com.inventory.backend.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;

    @Override
    @Transactional
    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new DuplicateResourceException("Email '" + request.getEmail() + "' sudah terdaftar");
        }

        User user = User.builder()
                .nama(request.getNama())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(Role.STAFF) // hardcode STAFF -- keputusan Tahap 16, bukan dari request
                .build();

        @SuppressWarnings("null")
        User saved = userRepository.save(user);
        String token = jwtService.generateToken(saved.getId(), saved.getEmail(), saved.getRole().name());

        return AuthResponse.builder()
                .token(token)
                .nama(saved.getNama())
                .role(saved.getRole())
                .build();
    }

    @Override
    public AuthResponse login(LoginRequest request) {
        try {
            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
            );
        } catch (Exception e) {
            throw new BadCredentialsException("Email atau password salah");
        }

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new BadCredentialsException("Email atau password salah"));

        String token = jwtService.generateToken(user.getId(), user.getEmail(), user.getRole().name());

        return AuthResponse.builder()
                .token(token)
                .nama(user.getNama())
                .role(user.getRole())
                .build();
    }
}
