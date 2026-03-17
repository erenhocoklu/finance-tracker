package com.financetrackersite.finance_tracker.entity;
import jakarta.persistence.*;

@Entity
@Table(name = "categories") 

public class Category {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY) // auto increment 
    private Long id;
    private String categoryName;

    public Long getId() {
        return id;
    }
    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return categoryName;
    }
    public void setName(String categoryName) {
        this.categoryName = categoryName;
    }
}

// categories dont need to know users