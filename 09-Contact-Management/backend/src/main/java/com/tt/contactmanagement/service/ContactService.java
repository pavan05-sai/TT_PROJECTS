package com.tt.contactmanagement.service;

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

@Service
public class ContactService {

    private final ContactRepository repository;

    public ContactService(ContactRepository repository) {
        this.repository = repository;
    }

    public List<Contact> list(String name) {
        if (name == null || name.isBlank()) {
            return repository.findAllByOrderByNameAsc();
        }
        return repository.findByNameContainingIgnoreCaseOrderByNameAsc(name.trim());
    }

    public Contact get(Long id) {
        return repository.findById(id).orElseThrow(() -> new NotFoundException("Contact " + id + " not found"));
    }

    @Transactional
    public Contact create(ContactRequest r) {
        return repository.save(apply(new Contact(), r));
    }

    @Transactional
    public Contact update(Long id, ContactRequest r) {
        return repository.save(apply(get(id), r));
    }

    @Transactional
    public void delete(Long id) {
        repository.delete(get(id));
    }

    private Contact apply(Contact c, ContactRequest r) {
        c.setName(r.name().trim());
        c.setPhone(r.phone().trim());
        c.setEmail(r.email().trim().toLowerCase());
        return c;
    }
}
