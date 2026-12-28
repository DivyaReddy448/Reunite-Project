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

import com.example.findback.findback.model.FoundItemModel;
import com.example.findback.findback.service.FoundItemService;
import org.springframework.web.bind.annotation.CrossOrigin;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
@RequestMapping("/found-items")
public class FoundItemController {

    @Autowired
    private FoundItemService foundItemService;

    // Create: Add a found item
    @PostMapping
    public FoundItemModel addFoundItem(@RequestBody FoundItemModel item) {
        return foundItemService.addFoundItem(item);
    }

    // Read: Get all found items
    @GetMapping
    public List<FoundItemModel> getAllFoundItems() {
        return foundItemService.getAllFoundItems();
    }

    // Read: Get a found item by ID
    @GetMapping("/{itemId}")
    public FoundItemModel getFoundItemById(@PathVariable int itemId) {
        return foundItemService.getFoundItemById(itemId);
    }

    // Update: Update a found item
    @PutMapping("/{itemId}")
    public FoundItemModel updateFoundItem(
            @PathVariable int itemId,
            @RequestBody FoundItemModel item) {
        return foundItemService.updateFoundItem(itemId, item);
    }

    // Delete: Delete a found item
    @DeleteMapping("/{itemId}")
    public String deleteFoundItem(@PathVariable int itemId) {
        foundItemService.deleteFoundItem(itemId);
        return "Found item deleted successfully";
    }
}