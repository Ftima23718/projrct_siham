package com.gestionproduits.service;

import com.gestionproduits.dto.InventoryMovementDTO;
import com.gestionproduits.entity.InventoryMovement;
import com.gestionproduits.entity.Product;
import com.gestionproduits.entity.User;
import com.gestionproduits.exception.ResourceNotFoundException;
import com.gestionproduits.repository.InventoryMovementRepository;
import com.gestionproduits.repository.ProductRepository;
import com.gestionproduits.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class InventoryMovementService {

    private final InventoryMovementRepository inventoryMovementRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    public Page<InventoryMovementDTO> getAllMovements(Pageable pageable) {
        Page<InventoryMovement> movements = inventoryMovementRepository.findAll(pageable);
        return movements.map(this::toDTO);
    }

    public Page<InventoryMovementDTO> getMovementsByProduct(Long productId, Pageable pageable) {
        Page<InventoryMovement> movements = inventoryMovementRepository
                .findByProductIdOrderByCreatedAtDesc(productId, pageable);
        return movements.map(this::toDTO);
    }

    public Page<InventoryMovementDTO> getMovementsByType(String type, Pageable pageable) {
        Page<InventoryMovement> movements = inventoryMovementRepository
                .findByTypeOrderByCreatedAtDesc(type, pageable);
        return movements.map(this::toDTO);
    }

    @Transactional
    public InventoryMovementDTO createMovement(InventoryMovementDTO dto, String userEmail) {
        Product product = productRepository.findById(dto.getProductId())
                .orElseThrow(() -> new ResourceNotFoundException("Product not found"));

        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        // Adjust product quantity
        if ("ENTRY".equals(dto.getType())) {
            product.setQuantity(product.getQuantity() + dto.getQuantity());
        } else if ("EXIT".equals(dto.getType())) {
            if (product.getQuantity() < dto.getQuantity()) {
                throw new IllegalArgumentException("Insufficient stock");
            }
            product.setQuantity(product.getQuantity() - dto.getQuantity());
        }

        productRepository.save(product);

        InventoryMovement movement = InventoryMovement.builder()
                .product(product)
                .type(dto.getType())
                .quantity(dto.getQuantity())
                .reason(dto.getReason())
                .notes(dto.getNotes())
                .user(user)
                .build();

        InventoryMovement saved = inventoryMovementRepository.save(movement);
        return toDTO(saved);
    }

    private InventoryMovementDTO toDTO(InventoryMovement movement) {
        return InventoryMovementDTO.builder()
                .id(movement.getId())
                .productId(movement.getProduct().getId())
                .productName(movement.getProduct().getName())
                .type(movement.getType())
                .quantity(movement.getQuantity())
                .reason(movement.getReason())
                .notes(movement.getNotes())
                .userId(movement.getUser().getId())
                .userName(movement.getUser().getFullName())
                .createdAt(movement.getCreatedAt())
                .build();
    }
}
