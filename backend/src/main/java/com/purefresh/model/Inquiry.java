package com.purefresh.model;

import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Inquiry {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name, phone, email, company, productType, installationType, location, dailyRequirement;
    @Column(length = 2000)
    private String message;
    private LocalDateTime createdAt = LocalDateTime.now();

    public Inquiry() {
    }

    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public String getPhone() {
        return phone;
    }

    public String getEmail() {
        return email;
    }

    public String getCompany() {
        return company;
    }

    public String getProductType() {
        return productType;
    }

    public String getInstallationType() {
        return installationType;
    }

    public String getLocation() {
        return location;
    }

    public String getDailyRequirement() {
        return dailyRequirement;
    }

    public String getMessage() {
        return message;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setName(String v) {
        name = v;
    }

    public void setPhone(String v) {
        phone = v;
    }

    public void setEmail(String v) {
        email = v;
    }

    public void setCompany(String v) {
        company = v;
    }

    public void setProductType(String v) {
        productType = v;
    }

    public void setInstallationType(String v) {
        installationType = v;
    }

    public void setLocation(String v) {
        location = v;
    }

    public void setDailyRequirement(String v) {
        dailyRequirement = v;
    }

    public void setMessage(String v) {
        message = v;
    }
}
