package com.financetrackersite.finance_tracker.controller;

import com.financetrackersite.finance_tracker.entity.Budget;
import com.financetrackersite.finance_tracker.service.BudgetService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/users/{userId}/budgets")

public class BudgetController {
    private final BudgetService budgetService;

    public BudgetController(BudgetService budgetService) {
        this.budgetService = budgetService;
    }


    @GetMapping
    public List<Budget> getAllBudgetsByUser(@PathVariable Long userId) {
        return budgetService.getAllBudgetsByUser(userId);
    }
    @GetMapping("/{month}")
    public ResponseEntity<Budget> getBudgetForUserAndMonth(@PathVariable Long userId, @PathVariable String month) {
        return ResponseEntity.ok(budgetService.getBudgetForUserAndMonth(userId, month));
    }

    // @GetMapping("/{budgetId}")
    // public ResponseEntity<Budget> getBudgetById(@PathVariable Long userId, @PathVariable Long budgetId) {
    //     return ResponseEntity.ok(budgetService.getBudgetById(budgetId));
    // }
    @PostMapping
    public ResponseEntity<Budget> createBudget(@PathVariable Long userId, @RequestBody Budget budget) {
        return ResponseEntity.ok(budgetService.createBudget(userId, budget));
    }
    @DeleteMapping("/{budgetId}")
    public ResponseEntity<Void> deleteBudget(@PathVariable Long userId, @PathVariable Long budgetId) {
        budgetService.deleteBudget(budgetId);
        return ResponseEntity.noContent().build();
    }
    @PutMapping("/{budgetId}")
    public ResponseEntity<Budget> updateBudget(@PathVariable Long userId,  @PathVariable Long budgetId, @RequestBody Budget budget) {
        return ResponseEntity.ok(budgetService.updateBudget(budgetId, budget));
    }

    @GetMapping("/{month}/status") // new funciton watch out
    public ResponseEntity<String> getBudgetStatus (@PathVariable Long userId, @PathVariable String month) {
        double spent = budgetService.getSpentAmount(userId, month);
        boolean overBudget = budgetService.isOverBudget(userId, month);
        String status;
        if (overBudget) {
            status = "OVER BUDGET! Spent: " + spent;
        }
        else {
            status = "On track. Spent: " + spent;
        }
        
        return ResponseEntity.ok(status);
    }
}