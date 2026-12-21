package com.tt.shoppingcart.controller;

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

@RestController
@RequestMapping("/api/cart")
public class CartController {

    private final CartService service;

    public CartController(CartService service) {
        this.service = service;
    }

    /** Calculate item totals and the cart total for [{productId, quantity}] (prices read from the database) */
    @PostMapping("/calculate")
    public CartResponse calculate(@Valid @RequestBody CartRequest request) {
        return service.calculate(request);
    }

    /** Optional: place an order - saves the cart lines and total */
    @PostMapping("/checkout")
    public ResponseEntity<OrderResponse> checkout(@Valid @RequestBody CartRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.placeOrder(request));
    }
}
