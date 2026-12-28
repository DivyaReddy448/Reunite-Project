
package com.example.findback.findback.service;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.findback.findback.model.ClaimModel;
import com.example.findback.findback.repo.ClaimRepo;

@Service
public class ClaimService {

    @Autowired
    private ClaimRepo claimRepo;

    // Create: Submit a claim
    public ClaimModel addClaim(ClaimModel claim) {

        // Set today's date automatically
        if (claim.getClaimDate() == null
                || claim.getClaimDate().isBlank()) {
            claim.setClaimDate(LocalDate.now().toString());
        }

        // Set default status
        if (claim.getStatus() == null
                || claim.getStatus().isBlank()) {
            claim.setStatus("PENDING");
        }

        return claimRepo.save(claim);
    }

    // Read: Get all claims
    public List<ClaimModel> getAllClaims() {
        return claimRepo.findAll();
    }

    // Read: Get a claim by ID
    public ClaimModel getClaimById(int claimId) {
        return claimRepo.findById(claimId).orElse(null);
    }

    // Update: Update an existing claim
    public ClaimModel updateClaim(int claimId, ClaimModel claim) {

        ClaimModel existingClaim =
                claimRepo.findById(claimId).orElse(null);

        if (existingClaim == null) {
            return null;
        }

        existingClaim.setUserId(claim.getUserId());
        existingClaim.setFoundItemId(claim.getFoundItemId());
        existingClaim.setClaimDescription(claim.getClaimDescription());

        if (claim.getClaimDate() != null
                && !claim.getClaimDate().isBlank()) {
            existingClaim.setClaimDate(claim.getClaimDate());
        }

        if (claim.getStatus() != null
                && !claim.getStatus().isBlank()) {
            existingClaim.setStatus(claim.getStatus());
        }

        return claimRepo.save(existingClaim);
    }

    // Delete: Delete a claim
    public void deleteClaim(int claimId) {
        claimRepo.deleteById(claimId);
    }
}
