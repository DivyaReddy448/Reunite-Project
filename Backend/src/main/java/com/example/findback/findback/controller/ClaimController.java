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

import com.example.findback.findback.model.ClaimModel;
import com.example.findback.findback.service.ClaimService;

@RestController
@RequestMapping("/claims")
public class ClaimController {

    @Autowired
    private ClaimService claimService;

    // Create: Submit a claim
    @PostMapping
    public ClaimModel addClaim(@RequestBody ClaimModel claim) {
        return claimService.addClaim(claim);
    }

    // Read: Get all claims
    @GetMapping
    public List<ClaimModel> getAllClaims() {
        return claimService.getAllClaims();
    }

    // Read: Get a claim by ID
    @GetMapping("/{claimId}")
    public ClaimModel getClaimById(@PathVariable int claimId) {
        return claimService.getClaimById(claimId);
    }

    // Update: Update a claim
    @PutMapping("/{claimId}")
    public ClaimModel updateClaim(
            @PathVariable int claimId,
            @RequestBody ClaimModel claim) {
        return claimService.updateClaim(claimId, claim);
    }

    // Delete: Delete a claim
    @DeleteMapping("/{claimId}")
    public String deleteClaim(@PathVariable int claimId) {
        claimService.deleteClaim(claimId);
        return "Claim deleted successfully";
    }
}
