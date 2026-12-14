package com.purefresh.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name, category, description, capacity, imageUrl;
    private Integer price;
    @Column(length = 1000)
    private String features;

    public Product() {
    }

    public Product(String name, String category, String description, Integer price, String capacity, String imageUrl, String features) {
        this.name = name;
        this.category = category;
        this.description = description;
        this.price = price;
        this.capacity = capacity;
        this.imageUrl = imageUrl;
        this.features = features;
    }

    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public String getCategory() {
        return category;
    }

    public String getDescription() {
        return description;
    }

    public Integer getPrice() {
        return price;
    }

    public String getCapacity() {
        return capacity;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public String getFeatures() {
        return features;
    }

    public void setId(Long v) {
        id = v;
    }

    public void setName(String v) {
        name = v;
    }

    public void setCategory(String v) {
        category = v;
    }

    public void setDescription(String v) {
        description = v;
    }

    public void setPrice(Integer v) {
        price = v;
    }

    public void setCapacity(String v) {
        capacity = v;
    }

    public void setImageUrl(String v) {
        imageUrl = v;
    }

    public void setFeatures(String v) {
        features = v;
    }
}
