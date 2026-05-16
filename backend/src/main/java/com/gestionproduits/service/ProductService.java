package com.gestionproduits.service;

import com.gestionproduits.dto.ProductDTO;
import com.gestionproduits.entity.Category;
import com.gestionproduits.entity.Product;
import com.gestionproduits.exception.ResourceNotFoundException;
import com.gestionproduits.repository.CategoryRepository;
import com.gestionproduits.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ProductService {

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;

    public Page<ProductDTO> getAllProducts(Pageable pageable) {
        Page<Product> products = productRepository.findAll(pageable);
        return products.map(this::toDTO);
    }

    public Page<ProductDTO> searchProducts(String searchTerm, Pageable pageable) {
        Page<Product> products = productRepository.search(searchTerm, pageable);
        return products.map(this::toDTO);
    }

    public Page<ProductDTO> getProductsByCategory(Long categoryId, Pageable pageable) {
        Page<Product> products = productRepository.findByCategoryId(categoryId, pageable);
        return products.map(this::toDTO);
    }

    public Page<ProductDTO> getLowStockProducts(Pageable pageable) {
        Page<Product> products = productRepository.findByQuantityLessThanOrderByQuantityAsc(5, pageable);
        return products.map(this::toDTO);
    }

    public ProductDTO getProductById(Long id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));
        return toDTO(product);
    }

    @Transactional
    public ProductDTO createProduct(ProductDTO dto) {
        if (productRepository.findByReference(dto.getReference()).isPresent()) {
            throw new IllegalArgumentException("Product with this reference already exists");
        }

        Category category = categoryRepository.findById(Long.parseLong(dto.getCategoryId().toString()))
                .orElseThrow(() -> new ResourceNotFoundException("Category not found"));

        Product product = Product.builder()
                .name(dto.getName())
                .reference(dto.getReference())
                .description(dto.getDescription())
                .price(dto.getPrice())
                .quantity(dto.getQuantity() != null ? dto.getQuantity() : 0)
                .minimumQuantity(dto.getMinimumQuantity() != null ? dto.getMinimumQuantity() : 5)
                .category(category)
                .status(dto.getStatus() != null ? dto.getStatus() : "ACTIVE")
                .build();

        Product saved = productRepository.save(product);
        return toDTO(saved);
    }

    @Transactional
    public ProductDTO updateProduct(Long id, ProductDTO dto) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));

        if (!product.getReference().equals(dto.getReference()) && 
            productRepository.findByReference(dto.getReference()).isPresent()) {
            throw new IllegalArgumentException("Product with this reference already exists");
        }

        Category category = categoryRepository.findById(Long.parseLong(dto.getCategoryId().toString()))
                .orElseThrow(() -> new ResourceNotFoundException("Category not found"));

        product.setName(dto.getName());
        product.setReference(dto.getReference());
        product.setDescription(dto.getDescription());
        product.setPrice(dto.getPrice());
        product.setMinimumQuantity(dto.getMinimumQuantity());
        product.setCategory(category);
        product.setStatus(dto.getStatus());
        product.setUpdatedAt(LocalDateTime.now());

        Product updated = productRepository.save(product);
        return toDTO(updated);
    }

    @Transactional
    public void deleteProduct(Long id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));
        productRepository.delete(product);
    }

    private ProductDTO toDTO(Product product) {
        return ProductDTO.builder()
                .id(product.getId())
                .name(product.getName())
                .reference(product.getReference())
                .description(product.getDescription())
                .price(product.getPrice())
                .quantity(product.getQuantity())
                .minimumQuantity(product.getMinimumQuantity())
                .categoryId(product.getCategory().getId())
                .categoryName(product.getCategory().getName())
                .status(product.getStatus())
                .createdAt(product.getCreatedAt())
                .updatedAt(product.getUpdatedAt())
                .build();
    }
}
