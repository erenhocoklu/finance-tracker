package com.financetrackersite.finance_tracker.entity;
import jakarta.persistence.*;
import java.util.List;

@Entity
@Table(name = "accounts") // very important study this again later
public class Account {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY) // auto increment the ids
    private Long id;

    private String accountName;
    private String accountType;
    private double balance;

    @ManyToOne(fetch = FetchType.EAGER) // many accounts beLonging to one user
    @JoinColumn(name = "user_id") // foreign key
    private User user;

    @OneToMany(mappedBy = "account", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Transaction> transactions;

    public Long getId() {
        return id;
    }
    public void setId(Long id) {
        this.id = id;
    }

    public String getAccountName() {
        return accountName;
    }
    public void setAccountName(String accountName) {
        this.accountName = accountName;
    }

    public String getAccountType() {
        return accountType;
    }
    public void setAccountType(String accountType) {
        this.accountType = accountType;
    }

    public double getBalance() {
        return balance;
    }
    public void setBalance(double balance) {
        this.balance = balance;
    }

    // since every account needs to know the user there is a get set user
    public User getUser() {
        return user;
    }
    public void setUser(User user) {
        this.user = user;
    }





}