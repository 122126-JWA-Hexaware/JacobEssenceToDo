package com.revature.utility;

import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Component;

import com.revature.models.User;
import com.revature.repos.UserRepository;

@Component
public class DataSeeder implements CommandLineRunner {
    private final UserRepository users;

    public DataSeeder(UserRepository users) {
        this.users = users;
    }

    @Override
    public void run(String... args) {
        if (users.findByUsername("jacob").isEmpty()) {
            users.save(new User("jacob", new BCryptPasswordEncoder().encode("password123")));
        }
    }
}