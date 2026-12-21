package com.tt.contactmanagement.controller;

import com.tt.contactmanagement.entity.*;
import com.tt.contactmanagement.repository.*;
import com.tt.contactmanagement.dto.*;
import com.tt.contactmanagement.exception.*;
import com.tt.contactmanagement.service.*;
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
@RequestMapping("/api/contacts")
public class ContactController {

    private final ContactService service;

    public ContactController(ContactService service) {
        this.service = service;
    }

    /** List contacts alphabetically; optional search by name: ?name=ash (partial, case-insensitive) */
    @GetMapping
    public List<Contact> list(@RequestParam(required = false) String name) {
        return service.list(name);
    }

    /** Get one contact */
    @GetMapping("/{id}")
    public Contact get(@PathVariable Long id) {
        return service.get(id);
    }

    /** Add a contact (name, phone, email) */
    @PostMapping
    public ResponseEntity<Contact> create(@Valid @RequestBody ContactRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.create(request));
    }

    /** Edit a contact */
    @PutMapping("/{id}")
    public Contact update(@PathVariable Long id, @Valid @RequestBody ContactRequest request) {
        return service.update(id, request);
    }

    /** Delete a contact */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
