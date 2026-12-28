package com.example.findback.findback.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.findback.findback.model.UserModel;
import com.example.findback.findback.repo.UserRepo;

@Service
public class UserService {

    @Autowired
    private UserRepo userRepo;

    // Create: Register a user
    public UserModel addUser(UserModel user) {
        return userRepo.save(user);
    }

    // Read: Get all users
    public List<UserModel> getAllUsers() {
        return userRepo.findAll();
    }

    // Read: Get a user by ID
    public UserModel getUserById(int userId) {
        return userRepo.findById(userId).orElse(null);
    }

    // Update: Update user details
    public UserModel updateUser(int userId, UserModel user) {
        UserModel existingUser = userRepo.findById(userId).orElse(null);

        if (existingUser == null) {
            return null;
        }

        existingUser.setFullName(user.getFullName());
        existingUser.setEmail(user.getEmail());
        existingUser.setPhone(user.getPhone());
        existingUser.setPassword(user.getPassword());

        return userRepo.save(existingUser);
    }

    // Delete: Delete a user
    public void deleteUser(int userId) {
        userRepo.deleteById(userId);
    }
}