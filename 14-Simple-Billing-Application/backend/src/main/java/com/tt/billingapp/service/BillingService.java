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
public class BillingService {

    /** Discount applies only when the subtotal is strictly greater than this amount (Rs. 1000). */
    public static final BigDecimal DISCOUNT_THRESHOLD = new BigDecimal("1000");
    public static final int DISCOUNT_PERCENT = 10;

    private final ProductRepository products;
    private final BillRepository bills;

    public BillingService(ProductRepository products, BillRepository bills) {
        this.products = products;
        this.bills = bills;
    }

    /** Preview: Item Total = Price x Quantity; subtotal; 10% discount if subtotal > 1000; final amount. Nothing is saved. */
    public BillResponse calculate(BillRequest request) {
        Map<Long, Integer> merged = new LinkedHashMap<>();
        for (BillItemRequest item : request.items()) {
            merged.merge(item.productId(), item.quantity(), Integer::sum);
        }
        List<LineItem> lines = new ArrayList<>();
        BigDecimal subtotal = BigDecimal.ZERO;
        for (Map.Entry<Long, Integer> e : merged.entrySet()) {
            Product p = products.findById(e.getKey())
                    .orElseThrow(() -> new NotFoundException("Product " + e.getKey() + " not found"));
            BigDecimal itemTotal = p.getPrice().multiply(BigDecimal.valueOf(e.getValue())).setScale(2, RoundingMode.HALF_UP);
            lines.add(new LineItem(p.getId(), p.getName(), p.getPrice(), e.getValue(), itemTotal));
            subtotal = subtotal.add(itemTotal);
        }
        boolean discounted = subtotal.compareTo(DISCOUNT_THRESHOLD) > 0;
        BigDecimal discount = discounted
                ? subtotal.multiply(BigDecimal.valueOf(DISCOUNT_PERCENT)).divide(BigDecimal.valueOf(100), 2, RoundingMode.HALF_UP)
                : BigDecimal.ZERO.setScale(2);
        BigDecimal finalAmount = subtotal.subtract(discount);
        return new BillResponse(null, request.customerName().trim(), LocalDateTime.now(), lines, subtotal,
                discounted ? DISCOUNT_PERCENT : 0, discount, finalAmount);
    }

    /** Saves the bill (optional feature) so it can be printed again later. */
    @Transactional
    public BillResponse generate(BillRequest request) {
        BillResponse calc = calculate(request);
        Bill bill = new Bill();
        bill.setCustomerName(calc.customerName());
        bill.setSubtotal(calc.subtotal());
        bill.setDiscountAmount(calc.discountAmount());
        bill.setFinalAmount(calc.finalAmount());
        bill.setCreatedAt(calc.createdAt());
        List<BillLine> lines = new ArrayList<>();
        for (LineItem li : calc.items()) {
            BillLine bl = new BillLine();
            bl.setProductName(li.productName());
            bl.setUnitPrice(li.unitPrice());
            bl.setQuantity(li.quantity());
            bl.setItemTotal(li.itemTotal());
            lines.add(bl);
        }
        bill.setLines(lines);
        return toResponse(bills.save(bill));
    }

    @Transactional(readOnly = true)
    public List<BillResponse> recent() {
        return bills.findTop20ByOrderByCreatedAtDesc().stream().map(this::toResponse).collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public BillResponse get(Long id) {
        return toResponse(bills.findById(id).orElseThrow(() -> new NotFoundException("Bill " + id + " not found")));
    }

    private BillResponse toResponse(Bill b) {
        List<LineItem> items = b.getLines().stream()
                .map(l -> new LineItem(null, l.getProductName(), l.getUnitPrice(), l.getQuantity(), l.getItemTotal()))
                .collect(Collectors.toList());
        int percent = b.getDiscountAmount().signum() > 0 ? DISCOUNT_PERCENT : 0;
        return new BillResponse(b.getId(), b.getCustomerName(), b.getCreatedAt(), items, b.getSubtotal(),
                percent, b.getDiscountAmount(), b.getFinalAmount());
    }
}
