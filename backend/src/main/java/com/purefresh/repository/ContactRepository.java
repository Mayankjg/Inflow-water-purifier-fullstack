package com.purefresh.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.purefresh.model.ContactMessage;

public interface ContactRepository extends JpaRepository<ContactMessage, Long> {
}
