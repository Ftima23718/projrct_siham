package com.gestionproduits.controller;

import com.gestionproduits.dto.InventoryMovementDTO;
import com.gestionproduits.service.InventoryMovementService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/inventory-movements")
@CrossOrigin
@RequiredArgsConstructor
public class InventoryMovementController {

    private final InventoryMovementService inventoryMovementService;

    @GetMapping
    public ResponseEntity<Page<InventoryMovementDTO>> getAllMovements(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        Pageable pageable = PageRequest.of(page, size);
        return ResponseEntity.ok(inventoryMovementService.getAllMovements(pageable));
    }

    @GetMapping("/product/{productId}")
    public ResponseEntity<Page<InventoryMovementDTO>> getMovementsByProduct(
            @PathVariable Long productId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        Pageable pageable = PageRequest.of(page, size);
        return ResponseEntity.ok(inventoryMovementService.getMovementsByProduct(productId, pageable));
    }

    @GetMapping("/type/{type}")
    public ResponseEntity<Page<InventoryMovementDTO>> getMovementsByType(
            @PathVariable String type,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        Pageable pageable = PageRequest.of(page, size);
        return ResponseEntity.ok(inventoryMovementService.getMovementsByType(type, pageable));
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN') or hasRole('GESTIONNAIRE')")
    public ResponseEntity<InventoryMovementDTO> createMovement(
            @RequestBody InventoryMovementDTO movementDTO,
            Authentication authentication) {
        String userEmail = authentication.getName();
        InventoryMovementDTO created = inventoryMovementService.createMovement(movementDTO, userEmail);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }
}
