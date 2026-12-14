package com.purefresh.controller;

import java.util.List;
import java.util.Map;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class InfoController {

    @GetMapping("/services")
    public List<Map<String, String>> services() {
        return List.of(
                Map.of("name", "Installation", "description", "Professional installation and commissioning."),
                Map.of("name", "Maintenance", "description", "Scheduled preventive maintenance."),
                Map.of("name", "Filter Replacement", "description", "Compatible filter and consumable replacement."),
                Map.of("name", "RO Repair", "description", "Troubleshooting and repair assistance."),
                Map.of("name", "AMC Services", "description", "Annual maintenance plans."),
                Map.of("name", "Water Testing", "description", "Water quality assessment.")
        );
    }

    @GetMapping("/industries")
    public List<String> industries() {
        return List.of("Residential Buildings", "Hospitals & Clinics", "Hotels & Restaurants", "Schools & Colleges", "Factories", "Offices", "Manufacturing", "Commercial Spaces");
    }

    @GetMapping("/blog")
    public List<Map<String, String>> blog() {
        return List.of(
                Map.of("title", "How to Choose a Water Purifier", "description", "Consider water source, quality report, daily usage and maintenance."),
                Map.of("title", "RO, UV and UF Explained", "description", "An introduction to common purification technologies."),
                Map.of("title", "Water Purifier Maintenance Tips", "description", "Basic maintenance habits for your water treatment system.")
        );
    }
}
