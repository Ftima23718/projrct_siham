package com.gestionproduits.controller;

import com.gestionproduits.dto.*;
import com.gestionproduits.service.ProductService;
import com.gestionproduits.service.OrderService;
import com.gestionproduits.service.InventoryMovementService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/dashboard")
@CrossOrigin
@RequiredArgsConstructor
public class DashboardController {

    private final ProductService productService;
    private final OrderService orderService;
    private final InventoryMovementService inventoryMovementService;

    @GetMapping("/stats")
    @PreAuthorize("authenticated")
    public ResponseEntity<Map<String, Object>> getDashboardStats() {
        Map<String, Object> stats = new HashMap<>();

        Pageable pageOne = PageRequest.of(0, 1);
        Page<ProductDTO> allProducts = productService.getAllProducts(pageOne);
        Page<ProductDTO> lowStockProducts = productService.getLowStockProducts(pageOne);
        Page<OrderDTO> allOrders = orderService.getOrdersByStatus(null, pageOne);

        stats.put("totalProducts", allProducts.getTotalElements());
        stats.put("lowStockProducts", lowStockProducts.getTotalElements());
        stats.put("totalOrders", allOrders.getTotalElements());
        stats.put("timestamp", System.currentTimeMillis());

        return ResponseEntity.ok(stats);
    }

    @GetMapping("/recent-products")
    @PreAuthorize("authenticated")
    public ResponseEntity<Page<ProductDTO>> getRecentProducts(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size) {
        Pageable pageable = PageRequest.of(page, size);
        return ResponseEntity.ok(productService.getAllProducts(pageable));
    }

    @GetMapping("/low-stock")
    @PreAuthorize("authenticated")
    public ResponseEntity<Page<ProductDTO>> getLowStockProducts(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size) {
        Pageable pageable = PageRequest.of(page, size);
        return ResponseEntity.ok(productService.getLowStockProducts(pageable));
    }

    @GetMapping("/recent-orders")
    @PreAuthorize("authenticated")
    public ResponseEntity<Page<OrderDTO>> getRecentOrders(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size) {
        Pageable pageable = PageRequest.of(page, size);
        return ResponseEntity.ok(orderService.getOrdersByStatus(null, pageable));
    }

    @GetMapping("/recent-movements")
    @PreAuthorize("authenticated")
    public ResponseEntity<Page<InventoryMovementDTO>> getRecentMovements(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size) {
        Pageable pageable = PageRequest.of(page, size);
        return ResponseEntity.ok(inventoryMovementService.getAllMovements(pageable));
    }
}
