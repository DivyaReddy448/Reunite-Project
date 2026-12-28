
package com.example.findback.findback.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import com.example.findback.findback.model.LostItemModel;
import com.example.findback.findback.repo.LostItemRepo;

@Service
public class LostItemService {

    @Autowired
    private LostItemRepo lostItemRepo;

    // Create: Add a lost item
    public LostItemModel addLostItem(LostItemModel item) {
        return lostItemRepo.save(item);
    }

    // Read: Get all lost items
    public List<LostItemModel> getAllLostItems() {
        return lostItemRepo.findAll();
    }

    // Read: Get lost items with pagination
    public Page<LostItemModel> getLostItemsByPage(Pageable pageable) {
        return lostItemRepo.findAll(pageable);
    }

    // Read: Get a lost item by ID
    public LostItemModel getLostItemById(int itemId) {
        return lostItemRepo.findById(itemId).orElse(null);
    }

    // Update: Update an existing lost item
    public LostItemModel updateLostItem(int itemId, LostItemModel item) {

        LostItemModel existingItem = lostItemRepo.findById(itemId)
                .orElse(null);

        if (existingItem == null) {
            return null;
        }

        existingItem.setItemName(item.getItemName());
        existingItem.setDescription(item.getDescription());
        existingItem.setCategory(item.getCategory());
        existingItem.setLostLocation(item.getLostLocation());
        existingItem.setLostDate(item.getLostDate());
        existingItem.setStatus(item.getStatus());

        return lostItemRepo.save(existingItem);
    }

    // Delete: Delete a lost item by ID
    public void deleteLostItem(int itemId) {
        lostItemRepo.deleteById(itemId);
    }
}
