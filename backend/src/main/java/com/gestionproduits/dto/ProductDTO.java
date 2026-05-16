package com.gestionproduits.dto;

import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProductDTO {
    private Long id;
    private String name;
    private String reference;
    private String description;
    private BigDecimal price;
    private Integer quantity;
    private Integer minimumQuantity;
    private Long categoryId;
    private String categoryName;
    private String status;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
