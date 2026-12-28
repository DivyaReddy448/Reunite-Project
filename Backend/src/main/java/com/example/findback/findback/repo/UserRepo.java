package com.example.findback.findback.repo;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.findback.findback.model.UserModel;

public interface UserRepo extends JpaRepository<UserModel, Integer> {

}