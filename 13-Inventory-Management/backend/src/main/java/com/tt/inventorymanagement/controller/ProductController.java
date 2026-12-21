package com.tt.inventorymanagement.controller;

import com.tt.inventorymanagement.entity.*;
import com.tt.inventorymanagement.repository.*;
import com.tt.inventorymanagement.dto.*;
import com.tt.inventorymanagement.exception.*;
import com.tt.inventorymanagement.service.*;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.*;
import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/products")
public class ProductController {

    private final ProductService service;

    public ProductController(ProductService service) {
        this.service = service;
    }

    /** List products; optional ?search= (name or product ID) and ?lowStock=true (quantity below 5) */
    @GetMapping
    public List<ProductResponse> list(@RequestParam(required = false) String search,
                                      @RequestParam(defaultValue = "false") boolean lowStock) {
        return service.list(search, lowStock);
    }

    /** Totals: number of products, low-stock products and stock value */
    @GetMapping("/summary")
    public InventorySummary summary() {
        return service.summary();
    }

    /** Add a product (unique product ID, price and quantity must not be negative) */
    @PostMapping
    public ResponseEntity<ProductResponse> create(@Valid @RequestBody ProductRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.create(request));
    }

    /** Update product details including price and stock */
    @PutMapping("/{id}")
    public ProductResponse update(@PathVariable Long id, @Valid @RequestBody ProductRequest request) {
        return service.update(id, request);
    }

    /** Set only the stock quantity, body {"quantity": 12} */
    @PatchMapping("/{id}/stock")
    public ProductResponse updateStock(@PathVariable Long id, @Valid @RequestBody StockRequest request) {
        return service.updateStock(id, request.quantity());
    }

    /** Delete a product */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
