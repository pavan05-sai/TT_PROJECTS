package com.tt.inventorymanagement.service;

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

@Service
public class ProductService {

    /** A product is low on stock when its quantity is below this number. */
    public static final int LOW_STOCK_THRESHOLD = 5;

    private final ProductRepository repository;

    public ProductService(ProductRepository repository) {
        this.repository = repository;
    }

    public List<ProductResponse> list(String search, boolean lowStockOnly) {
        List<Product> products = (search == null || search.isBlank())
                ? repository.findAllByOrderByNameAsc() : repository.search(search.trim());
        return products.stream()
                .filter(p -> !lowStockOnly || p.getQuantity() < LOW_STOCK_THRESHOLD)
                .map(this::toResponse).collect(Collectors.toList());
    }

    public InventorySummary summary() {
        return new InventorySummary(repository.count(), repository.countByQuantityLessThan(LOW_STOCK_THRESHOLD),
                LOW_STOCK_THRESHOLD, repository.totalStockValue());
    }

    @Transactional
    public ProductResponse create(ProductRequest r) {
        String code = r.productId().trim().toUpperCase();
        if (repository.existsByProductId(code)) {
            throw new ConflictException("Product ID " + code + " already exists");
        }
        Product p = new Product();
        p.setProductId(code);
        p.setName(r.name().trim());
        p.setPrice(r.price());
        p.setQuantity(r.quantity());
        return toResponse(repository.save(p));
    }

    @Transactional
    public ProductResponse update(Long id, ProductRequest r) {
        Product p = find(id);
        String code = r.productId().trim().toUpperCase();
        repository.findByProductId(code).ifPresent(other -> {
            if (!other.getId().equals(id)) {
                throw new ConflictException("Product ID " + code + " is already used by another product");
            }
        });
        p.setProductId(code);
        p.setName(r.name().trim());
        p.setPrice(r.price());
        p.setQuantity(r.quantity());
        return toResponse(repository.save(p));
    }

    @Transactional
    public ProductResponse updateStock(Long id, int quantity) {
        Product p = find(id);
        p.setQuantity(quantity);
        return toResponse(repository.save(p));
    }

    @Transactional
    public void delete(Long id) {
        repository.delete(find(id));
    }

    private Product find(Long id) {
        return repository.findById(id).orElseThrow(() -> new NotFoundException("Product " + id + " not found"));
    }

    private ProductResponse toResponse(Product p) {
        return new ProductResponse(p.getId(), p.getProductId(), p.getName(), p.getPrice(), p.getQuantity(),
                p.getQuantity() < LOW_STOCK_THRESHOLD);
    }
}
