package com.tt.billingapp.service;

import com.tt.billingapp.entity.*;
import com.tt.billingapp.repository.*;
import com.tt.billingapp.dto.*;
import com.tt.billingapp.exception.*;
import com.tt.billingapp.service.*;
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
}
