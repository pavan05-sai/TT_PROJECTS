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
public class CartService {

    private final ProductRepository products;
    private final ShopOrderRepository orders;

    public CartService(ProductRepository products, ShopOrderRepository orders) {
        this.products = products;
        this.orders = orders;
    }

    /** Authoritative cart calculation: prices always come from the database, never from the client. */
    public CartResponse calculate(CartRequest request) {
        Map<Long, Integer> merged = new LinkedHashMap<>();
        for (CartItemRequest item : request.items()) {
            merged.merge(item.productId(), item.quantity(), Integer::sum);
        }
        List<CartLine> lines = new ArrayList<>();
        BigDecimal total = BigDecimal.ZERO;
        int count = 0;
        for (Map.Entry<Long, Integer> e : merged.entrySet()) {
            Product p = products.findById(e.getKey())
                    .orElseThrow(() -> new NotFoundException("Product " + e.getKey() + " not found"));
            int qty = e.getValue();
            if (qty > 100) {
                throw new BadRequestException("Quantity for " + p.getName() + " cannot exceed 100");
            }
            BigDecimal lineTotal = p.getPrice().multiply(BigDecimal.valueOf(qty)).setScale(2, RoundingMode.HALF_UP);
            lines.add(new CartLine(p.getId(), p.getName(), p.getPrice(), qty, lineTotal));
            total = total.add(lineTotal);
            count += qty;
        }
        return new CartResponse(lines, count, total);
    }

    /** Optional feature: save the cart as an order (prices are copied so later price changes do not alter it). */
    @Transactional
    public OrderResponse placeOrder(CartRequest request) {
        CartResponse cart = calculate(request);
        if (cart.lines().isEmpty()) {
            throw new BadRequestException("Cart is empty");
        }
        ShopOrder order = new ShopOrder();
        order.setCreatedAt(LocalDateTime.now());
        order.setOrderTotal(cart.cartTotal());
        List<OrderLine> lines = new ArrayList<>();
        for (CartLine l : cart.lines()) {
            OrderLine ol = new OrderLine();
            ol.setProductName(l.name());
            ol.setUnitPrice(l.price());
            ol.setQuantity(l.quantity());
            ol.setLineTotal(l.lineTotal());
            lines.add(ol);
        }
        order.setLines(lines);
        ShopOrder saved = orders.save(order);
        return new OrderResponse(saved.getId(), saved.getCreatedAt(), cart);
    }
}
