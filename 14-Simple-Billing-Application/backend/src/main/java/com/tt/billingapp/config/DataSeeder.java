package com.tt.billingapp.config;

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
import org.springframework.stereotype.Component;
import org.springframework.boot.CommandLineRunner;
/** Inserts demo shop products the first time the application starts with an empty table. */
@Component
public class DataSeeder implements CommandLineRunner {

    private final ProductRepository repository;

    public DataSeeder(ProductRepository repository) {
        this.repository = repository;
    }

    @Override
    public void run(String... args) {
        if (repository.count() > 0) {
            return;
        }
        String[][] data = {{"Rice 1kg", "62.00"}, {"Sugar 1kg", "45.50"}, {"Cooking Oil 1L", "145.00"}, {"Tea Powder 250g", "110.00"},
                {"Biscuits Pack", "30.00"}, {"Bath Soap", "38.00"}, {"Detergent 1kg", "180.00"}, {"Notebook", "60.00"}};
        for (String[] row : data) {
            Product p = new Product();
            p.setName(row[0]);
            p.setPrice(new BigDecimal(row[1]));
            repository.save(p);
        }
    }
}
