package com.purefresh.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.purefresh.model.Product;

public interface ProductRepository extends JpaRepository<Product, Long> {
}
