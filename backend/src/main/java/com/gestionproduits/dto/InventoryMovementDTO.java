package com.gestionproduits.dto;

import lombok.*;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class InventoryMovementDTO {
    private Long id;
    private Long productId;
    private String productName;
    private String type;
    private Integer quantity;
    private String reason;
    private String notes;
    private Long userId;
    private String userName;
    private LocalDateTime createdAt;
}
