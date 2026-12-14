package com.purefresh.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import com.purefresh.model.Product;
import com.purefresh.repository.ProductRepository;

@Configuration
public class DataSeeder {

    @Bean
    CommandLineRunner seedProducts(ProductRepository repo) {
        return args -> {
            if (repo.count() == 0) {
                repo.save(new Product("Aura RO Water Purifier", "Domestic", "A compact reverse-osmosis purifier for everyday home use.", 12999, "12 L storage", "https://images.unsplash.com/photo-1624948465027-6f9b510a6e5e?auto=format&fit=crop&w=900&q=85", "Multi-stage filtration,Compact design,Easy filter access"));
                repo.save(new Product("Pure UV Water Purifier", "Domestic", "UV purification designed for suitable treated water sources.", 10999, "8 L storage", "https://images.unsplash.com/photo-1564419320461-6870880221ad?auto=format&fit=crop&w=900&q=85", "UV treatment,Wall-mount option,Low-maintenance design"));
                repo.save(new Product("UF Gravity Purifier", "Domestic", "A practical non-electric option for appropriate water conditions.", 4999, "10 L capacity", "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=85", "No electricity required,Easy to use,Compact footprint"));
                repo.save(new Product("Commercial RO System", "Commercial", "Commercial water treatment equipment configured to site requirements.", 45999, "Custom LPH", "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=900&q=85", "Configurable capacity,Service support,Site assessment"));
                repo.save(new Product("Industrial RO Plant", "Industrial", "Industrial reverse-osmosis solutions engineered for project needs.", 0, "Custom LPH", "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=900&q=85", "Project-based design,Pre-treatment options,Commissioning support"));
                repo.save(new Product("Water Softener System", "Industrial", "Water-softening systems designed for hardness reduction applications.", 0, "Custom flow rate", "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=900&q=85", "Resin-based options,Multiple capacities,Maintenance support"));
            }
        };
    }
}
