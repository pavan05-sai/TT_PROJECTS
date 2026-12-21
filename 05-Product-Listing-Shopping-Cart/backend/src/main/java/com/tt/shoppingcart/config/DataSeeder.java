package com.tt.shoppingcart.config;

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
import org.springframework.stereotype.Component;
import org.springframework.boot.CommandLineRunner;
/** Inserts a few demo products the first time the application starts with an empty table. */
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
        String[][] data = {
                {"Wireless Mouse", "599.00"}, {"USB-C Cable", "249.50"}, {"Notebook (200 pages)", "89.00"},
                {"Water Bottle", "349.00"}, {"Backpack", "1299.00"}, {"Bluetooth Earphones", "1499.00"}};
        for (String[] row : data) {
            Product p = new Product();
            p.setName(row[0]);
            p.setPrice(new BigDecimal(row[1]));
            repository.save(p);
        }
    }
}
