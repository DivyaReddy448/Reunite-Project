package com.example.findback.findback.repo;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.findback.findback.model.ClaimModel;

public interface ClaimRepo extends JpaRepository<ClaimModel, Integer> {

}