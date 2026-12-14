package com.purefresh.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.purefresh.model.Inquiry;

public interface InquiryRepository extends JpaRepository<Inquiry, Long> {
}
