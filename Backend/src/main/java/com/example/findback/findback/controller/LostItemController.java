
package com.example.findback.findback.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.findback.findback.model.LostItemModel;
import com.example.findback.findback.service.LostItemService;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
@RequestMapping("/lost-items")
public class LostItemController {

    @Autowired
    private LostItemService lostItemService;

    @PostMapping
    public LostItemModel addLostItem(@RequestBody LostItemModel item) {
        return lostItemService.addLostItem(item);
    }

    @GetMapping
    public List<LostItemModel> getAllLostItems() {
        return lostItemService.getAllLostItems();
    }

    // Pagination: 5 items per page
    @GetMapping("/page")
    public Page<LostItemModel> getLostItemsByPage(
            @RequestParam(defaultValue = "0") int page) {

        Pageable pageable = PageRequest.of(page, 5);

        return lostItemService.getLostItemsByPage(pageable);
    }

    @GetMapping("/{itemId}")
    public LostItemModel getLostItemById(@PathVariable int itemId) {
        return lostItemService.getLostItemById(itemId);
    }

    @DeleteMapping("/{itemId}")
    public String deleteLostItem(@PathVariable int itemId) {
        lostItemService.deleteLostItem(itemId);
        return "Lost item deleted successfully";
    }

    @PutMapping("/{itemId}")
    public LostItemModel updateLostItem(
            @PathVariable int itemId,
            @RequestBody LostItemModel item) {
        return lostItemService.updateLostItem(itemId, item);
    }
}
