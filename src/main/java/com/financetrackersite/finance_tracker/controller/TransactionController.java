package com.financetrackersite.finance_tracker.controller;

import com.financetrackersite.finance_tracker.entity.Transaction;
import com.financetrackersite.finance_tracker.service.TransactionService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/users/{userId}/accounts/{accountId}/transactions")
 
public class TransactionController {
    private final TransactionService transactionService;

    public TransactionController(TransactionService transactionService) {
        this.transactionService = transactionService;
    }

    @GetMapping
    public List<Transaction> getTransactionsByUserId(@PathVariable Long userId, @PathVariable Long accountId) {
        return transactionService.getTransactionsByAccountId(accountId);
    }

    @GetMapping("/{transactionId}")
    public ResponseEntity<Transaction> getTransactionById(@PathVariable Long userId, @PathVariable Long accountId, @PathVariable Long transactionId) {
        return ResponseEntity.ok(transactionService.getTransactionById(transactionId));
    }
    @PostMapping // when creating a transaction the the account is already inside a request body.
    public ResponseEntity<Transaction> createTransaction(@PathVariable Long userId, @PathVariable Long accountId, @RequestBody Transaction transaction) {
        return ResponseEntity.ok(transactionService.createTransaction(accountId, transaction));
    }
    @DeleteMapping("/{transactionId}")
    public ResponseEntity<Void> deleteTransaction(@PathVariable Long userId, @PathVariable Long accountId, @PathVariable Long transactionId) {
        transactionService.deleteTransaction(transactionId);
        return ResponseEntity.noContent().build();
    }
    @PutMapping("/{transactionId}") // identifies which specific record to act on
    public ResponseEntity<Transaction> updateTransaction(@PathVariable Long userId, @PathVariable Long accountId, @PathVariable Long transactionId, @RequestBody Transaction transaction) {
        return ResponseEntity.ok(transactionService.updateTransaction(transactionId, transaction));
    }
}