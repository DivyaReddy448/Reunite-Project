
package com.example.findback.findback.repo;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.findback.findback.model.LostItemModel;

public interface LostItemRepo extends JpaRepository<LostItemModel, Integer> {

}
