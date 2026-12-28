package com.example.findback.findback.repo;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.findback.findback.model.FoundItemModel;

public interface FoundItemRepo extends JpaRepository<FoundItemModel, Integer> {

}