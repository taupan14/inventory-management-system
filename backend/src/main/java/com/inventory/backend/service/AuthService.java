// service/AuthService.java
package com.inventory.backend.service;

import com.inventory.backend.dto.auth.AuthResponse;
import com.inventory.backend.dto.auth.LoginRequest;
import com.inventory.backend.dto.auth.RegisterRequest;

public interface AuthService {
    AuthResponse register(RegisterRequest request);
    AuthResponse login(LoginRequest request);
}
