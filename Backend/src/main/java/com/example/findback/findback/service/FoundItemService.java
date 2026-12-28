package com.example.findback.findback.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.findback.findback.model.FoundItemModel;
import com.example.findback.findback.repo.FoundItemRepo;

@Service
public class FoundItemService {

    @Autowired
    private FoundItemRepo foundItemRepo;

    // Create: Add a found item
    public FoundItemModel addFoundItem(FoundItemModel item) {
        return foundItemRepo.save(item);
    }

    // Read: Get all found items
    public List<FoundItemModel> getAllFoundItems() {
        return foundItemRepo.findAll();
    }

    // Read: Get a found item by ID
    public FoundItemModel getFoundItemById(int itemId) {
        return foundItemRepo.findById(itemId).orElse(null);
    }

    // Update: Update an existing found item
    public FoundItemModel updateFoundItem(int itemId, FoundItemModel item) {
        FoundItemModel existingItem = foundItemRepo.findById(itemId).orElse(null);

        if (existingItem == null) {
            return null;
        }

        existingItem.setItemName(item.getItemName());
        existingItem.setDescription(item.getDescription());
        existingItem.setCategory(item.getCategory());
        existingItem.setFoundLocation(item.getFoundLocation());
        existingItem.setFoundDate(item.getFoundDate());
        existingItem.setStatus(item.getStatus());

        return foundItemRepo.save(existingItem);
    }

    // Delete: Delete a found item
    public void deleteFoundItem(int itemId) {
        foundItemRepo.deleteById(itemId);
    }
}