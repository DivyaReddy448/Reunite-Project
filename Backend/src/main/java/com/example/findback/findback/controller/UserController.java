package com.example.findback.findback.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.findback.findback.model.UserModel;
import com.example.findback.findback.service.UserService;

@RestController
@RequestMapping("/users")
public class UserController {

    @Autowired
    private UserService userService;

    // Create: Register a user
    @PostMapping
    public UserModel addUser(@RequestBody UserModel user) {
        return userService.addUser(user);
    }

    // Read: Get all users
    @GetMapping
    public List<UserModel> getAllUsers() {
        return userService.getAllUsers();
    }

    // Read: Get a user by ID
    @GetMapping("/{userId}")
    public UserModel getUserById(@PathVariable int userId) {
        return userService.getUserById(userId);
    }

    // Update: Update user details
    @PutMapping("/{userId}")
    public UserModel updateUser(
            @PathVariable int userId,
            @RequestBody UserModel user) {
        return userService.updateUser(userId, user);
    }

    // Delete: Delete a user
    @DeleteMapping("/{userId}")
    public String deleteUser(@PathVariable int userId) {
        userService.deleteUser(userId);
        return "User deleted successfully";
    }
}