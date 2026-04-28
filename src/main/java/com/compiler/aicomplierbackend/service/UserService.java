package com.compiler.aicomplierbackend.service;

import com.compiler.aicomplierbackend.dto.LoginRequest;
import com.compiler.aicomplierbackend.dto.RegisterRequest;
import com.compiler.aicomplierbackend.entity.User;
import com.compiler.aicomplierbackend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;

    public User register(RegisterRequest request) {
        // Validate name, email, password
        if (request.getName() == null || request.getName().trim().isEmpty()) {
            throw new RuntimeException("Name cannot be empty");
        }
        if (request.getEmail() == null || !request.getEmail().contains("@")) {
            throw new RuntimeException("Invalid email format");
        }
        if (request.getPassword() == null || request.getPassword().length() < 6) {
            throw new RuntimeException("Password must be at least 6 characters long");
        }

        // Check duplicate email
        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
            throw new RuntimeException("Email already exists");
        }

        // Save user
        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(request.getPassword()); // In real app, hash password
        return userRepository.save(user);
    }

    public User login(LoginRequest request) {
        // Check email exists
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Check password matches
        if (!user.getPassword().equals(request.getPassword())) { // In real app, compare hashed
            throw new RuntimeException("Invalid password");
        }

        return user;
    }
}
