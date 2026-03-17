package com.financetrackersite.finance_tracker.controller;

import com.financetrackersite.finance_tracker.entity.Account;
import com.financetrackersite.finance_tracker.service.AccountService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/users/{userId}/accounts")

public class AccountController {
    private final AccountService accountService;

    public AccountController(AccountService accountService) {
        this.accountService = accountService;
    }

    @GetMapping
    public List<Account> getAllAccounts(@PathVariable Long userId) {
        return accountService.getAccountsByUserId(userId);
    }
   
    @GetMapping("/{accountId}") // the account of the user with the coresponding id
    public ResponseEntity<Account> getAccountById(@PathVariable Long userId, @PathVariable Long accountId) {
        return ResponseEntity.ok(accountService.getAccountById(accountId));
    }
    @PostMapping // creates account for the user
    public ResponseEntity<Account> createAccount(@PathVariable Long userId, @RequestBody Account account) {
        return ResponseEntity.ok(accountService.createAccount(userId, account));
    }
    @DeleteMapping("/{accountId}")
    public ResponseEntity<Void> deleteAccount(@PathVariable Long userId, @PathVariable Long accountId) {
        accountService.deleteAccount(accountId);
        return ResponseEntity.noContent().build();
    }
    @PutMapping ("/{accountId}")
    public ResponseEntity<Account> updateAccount(@PathVariable Long userId, @PathVariable Long accountId, @RequestBody Account account) {
        return ResponseEntity.ok(accountService.updateAccount(accountId, account));
    }
}