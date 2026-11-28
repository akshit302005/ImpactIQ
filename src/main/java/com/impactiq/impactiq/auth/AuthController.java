package com.impactiq.impactiq.auth;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    public AuthController(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            JwtUtil jwtUtil) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtil = jwtUtil;
    }

    public record SignupRequest(String name, String email, String password, String role) {}
    public record LoginRequest(String email, String password) {}
    public record UpdateProfileRequest(String name, String role) {}

    @PostMapping("/signup")
    public ResponseEntity<?> signup(@RequestBody SignupRequest req) {
        if (req.email() == null || req.password() == null || req.name() == null) {
            return ResponseEntity.badRequest().body(Map.of("error", "Name, email, and password are required."));
        }

        String normalizedEmail = req.email().trim().toLowerCase();
        if (userRepository.existsByEmail(normalizedEmail)) {
            return ResponseEntity.badRequest().body(Map.of("error", "Email is already registered."));
        }

        User user = new User();
        user.setName(req.name().trim());
        user.setEmail(normalizedEmail);
        user.setPassword(passwordEncoder.encode(req.password()));
        if (req.role() != null && !req.role().isBlank()) {
            user.setRole(req.role().trim());
        }

        userRepository.save(user);
        String token = jwtUtil.generateToken(user.getEmail());

        return ResponseEntity.ok(buildAuthResponse(token, user));
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest req) {
        String normalizedEmail = req.email() != null ? req.email().trim().toLowerCase() : "";
        User user = userRepository.findByEmail(normalizedEmail).orElse(null);

        if (user == null || !passwordEncoder.matches(req.password(), user.getPassword())) {
            return ResponseEntity.status(401).body(Map.of("error", "Invalid email or password."));
        }

        String token = jwtUtil.generateToken(user.getEmail());
        return ResponseEntity.ok(buildAuthResponse(token, user));
    }

    @GetMapping("/profile")
    public ResponseEntity<?> getProfile(Authentication auth) {
        User user = userRepository.findByEmail(auth.getName()).orElse(null);
        if (user == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(toSafeUser(user));
    }

    @PutMapping("/profile")
    public ResponseEntity<?> updateProfile(
            Authentication auth,
            @RequestBody UpdateProfileRequest req) {
        User user = userRepository.findByEmail(auth.getName()).orElse(null);
        if (user == null) {
            return ResponseEntity.notFound().build();
        }

        if (req.name() != null && !req.name().isBlank()) {
            user.setName(req.name().trim());
        }
        if (req.role() != null && !req.role().isBlank()) {
            user.setRole(req.role().trim());
        }

        userRepository.save(user);
        return ResponseEntity.ok(toSafeUser(user));
    }

    private Map<String, Object> buildAuthResponse(String token, User user) {
        Map<String, Object> res = new HashMap<>();
        res.put("token", token);
        res.put("user", toSafeUser(user));
        return res;
    }

    private Map<String, Object> toSafeUser(User user) {
        Map<String, Object> map = new HashMap<>();
        map.put("id", user.getId());
        map.put("name", user.getName());
        map.put("email", user.getEmail());
        map.put("role", user.getRole());
        map.put("createdAt", user.getCreatedAt());
        map.put("analyzedRepos", user.getAnalyzedRepos());
        return map;
    }
}