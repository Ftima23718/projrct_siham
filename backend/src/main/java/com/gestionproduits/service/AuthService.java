package com.gestionproduits.service;

import com.gestionproduits.dto.JwtTokenDTO;
import com.gestionproduits.dto.LoginDTO;
import com.gestionproduits.dto.RegisterDTO;
import com.gestionproduits.entity.Role;
import com.gestionproduits.entity.User;
import com.gestionproduits.exception.UnauthorizedException;
import com.gestionproduits.repository.RoleRepository;
import com.gestionproduits.repository.UserRepository;
import com.gestionproduits.security.JwtTokenProvider;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider jwtTokenProvider;

    @Value("${app.jwtExpiration}")
    private long jwtExpiration;

    @Transactional
    public JwtTokenDTO register(RegisterDTO registerDTO) {
        if (userRepository.findByEmail(registerDTO.getEmail()).isPresent()) {
            throw new IllegalArgumentException("Email already exists");
        }

        Role employeeRole = roleRepository.findByName("EMPLOYEE")
                .orElseThrow(() -> new RuntimeException("Role EMPLOYEE not found"));

        User user = User.builder()
                .fullName(registerDTO.getFullName())
                .email(registerDTO.getEmail())
                .passwordHash(passwordEncoder.encode(registerDTO.getPassword()))
                .role(employeeRole)
                .status("ACTIVE")
                .build();

        userRepository.save(user);

        String token = jwtTokenProvider.generateToken(user.getEmail());
        return JwtTokenDTO.builder()
                .accessToken(token)
                .expiresIn(jwtExpiration)
                .build();
    }

    public JwtTokenDTO login(LoginDTO loginDTO) {
        User user = userRepository.findByEmail(loginDTO.getEmail())
                .orElseThrow(() -> new UnauthorizedException("Invalid credentials"));

        if (!passwordEncoder.matches(loginDTO.getPassword(), user.getPasswordHash())) {
            throw new UnauthorizedException("Invalid credentials");
        }

        if (!"ACTIVE".equals(user.getStatus())) {
            throw new UnauthorizedException("User account is inactive");
        }

        String token = jwtTokenProvider.generateToken(user.getEmail());
        return JwtTokenDTO.builder()
                .accessToken(token)
                .expiresIn(jwtExpiration)
                .build();
    }
}
