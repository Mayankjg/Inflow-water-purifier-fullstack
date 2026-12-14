package com.purefresh.controller;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import com.purefresh.model.Inquiry;
import com.purefresh.repository.InquiryRepository;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/inquiries")
public class InquiryController {

    private final InquiryRepository repo;

    public InquiryController(InquiryRepository repo) {
        this.repo = repo;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Inquiry create(@Valid @RequestBody Inquiry item) {
        if (item.getName() == null || item.getName().isBlank() || item.getPhone() == null || item.getPhone().isBlank() || item.getProductType() == null || item.getProductType().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Name, phone and product type are required");
        }
        return repo.save(item);
    }
}
