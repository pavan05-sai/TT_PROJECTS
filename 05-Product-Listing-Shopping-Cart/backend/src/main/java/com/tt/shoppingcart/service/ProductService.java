package com.tt.shoppingcart.service;

import com.tt.shoppingcart.entity.*;
import com.tt.shoppingcart.repository.*;
import com.tt.shoppingcart.dto.*;
import com.tt.shoppingcart.exception.*;
import com.tt.shoppingcart.service.*;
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

    private final ProductRepository repository;

    public ProductService(ProductRepository repository) {
        this.repository = repository;
    }

    public List<Product> list() {
        return repository.findAllByOrderByNameAsc();
    }

    @Transactional
    public Product create(ProductRequest r) {
        Product p = new Product();
        p.setName(r.name().trim());
        p.setPrice(r.price());
        return repository.save(p);
    }

    @Transactional
    public void delete(Long id) {
        Product p = repository.findById(id).orElseThrow(() -> new NotFoundException("Product " + id + " not found"));
        repository.delete(p);
    }
}
