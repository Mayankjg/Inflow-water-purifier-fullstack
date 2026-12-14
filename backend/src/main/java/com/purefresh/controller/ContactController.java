package com.purefresh.controller;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import com.purefresh.model.ContactMessage;
import com.purefresh.repository.ContactRepository;

@RestController
@RequestMapping("/api/contact")
public class ContactController {

    private final ContactRepository repo;

    public ContactController(ContactRepository repo) {
        this.repo = repo;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ContactMessage create(@RequestBody ContactMessage item) {
        if (item.getName() == null || item.getName().isBlank() || item.getEmail() == null || item.getEmail().isBlank() || item.getMessage() == null || item.getMessage().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Name, email and message are required");
        }
        return repo.save(item);
    }
}
