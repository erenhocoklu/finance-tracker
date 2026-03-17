package com.financetrackersite.finance_tracker.entity;
import jakarta.persistence.*;

@Entity
@Table(name = "budgets")

public class Budget {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)

    private Long id;

    private String month; // it has a monthly budget
    private double limitAmount; // monthly limits

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "user_id")
    private User user;

    public Long getId() {
        return id;
    }
    public void setId(Long id) {
        this.id = id;
    }

    public String getMonth() {
        return month;
    }
    public void setMonth(String month) {
        this.month = month;
    }

    public double getLimitAmount() {
        return limitAmount;
    }
    public void setLimitAmount(double limitAmount) {
        this.limitAmount = limitAmount;
    }

    // since every budget needs to know the user there is a get set user
    public User getUser() {
        return user;
    }
    public void setUser(User user) {
        this.user = user;
    }
}
