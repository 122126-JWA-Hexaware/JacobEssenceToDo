package com.revature.controllers;

import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import com.revature.repos.UserRepository;
import com.revature.utility.JwtService;

import com.revature.models.LoginResponse;
import com.revature.models.LoginRequest;
import com.revature.models.User;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

@RestController
public class AuthController {

    private UserRepository users;
    private JwtService jwt;

    private BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

    public AuthController(UserRepository users, JwtService jwt) {
        this.users = users;
        this.jwt = jwt;
    }

    @PostMapping("/api/auth/login")
    public LoginResponse login(@RequestBody LoginRequest request){
        User user = users.findByUsername(request.getUsername())
            .filter(u -> request.getPassword() != null && encoder.matches(request.getPassword(), u.getPasswordHash()))
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED));
        
        LoginResponse response = new LoginResponse();
        response.setToken(jwt.createToken(user.getId()));
        response.setUsername(user.getUsername());
        return response;
    }
}
