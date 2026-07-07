// dto/auth/AuthResponse.java
package com.inventory.backend.dto.auth;

import com.inventory.backend.entity.Role;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
@AllArgsConstructor
public class AuthResponse {
    private Long id;
    private String token;
    private String nama;
    private Role role;
}
