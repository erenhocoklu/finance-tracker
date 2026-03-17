package com.financetrackersite.finance_tracker.service;

import com.financetrackersite.finance_tracker.entity.Budget;
import com.financetrackersite.finance_tracker.entity.User;
import com.financetrackersite.finance_tracker.repository.BudgetRepository;
import com.financetrackersite.finance_tracker.repository.TransactionRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service 
public class BudgetService{

    private final BudgetRepository budgetRepository;
    private final TransactionRepository transactionRepository;
    private final UserService userService;

    public BudgetService(BudgetRepository budgetRepository, TransactionRepository transactionRepository, UserService userService) {
        this.budgetRepository = budgetRepository;
        this.transactionRepository = transactionRepository;
        this.userService = userService;
    }

    public List<Budget> getAllBudgetsByUser(Long userId) {
        return budgetRepository.findByUserId(userId);
    }

    public Budget getBudgetById(Long id) {
        return budgetRepository.findById(id).orElseThrow(() -> new RuntimeException("Budget not found with id: " + id));
    }
    public Budget createBudget(Long userId, Budget budget) {
        boolean exists = budgetRepository.findByUserIdAndMonth(userId, budget.getMonth( )).isPresent();
        if (exists) {
            throw new RuntimeException("Budget already exists for month: " + budget.getMonth());
        }
        User user = userService.getUserById(userId);
        budget.setUser(user);
        return budgetRepository.save(budget);
    }
    public void deleteBudget(Long id) {
        budgetRepository.deleteById(id);
    }
    public Budget updateBudget(Long id, Budget updatedBudget) {
        Budget existing = budgetRepository.findById(id).orElseThrow(() -> new RuntimeException("Budget not found with id: " + id)); 

        if (!existing.getMonth().equals(updatedBudget.getMonth())) {
            boolean monthTaken = budgetRepository.findByUserIdAndMonth(existing.getUser().getId(), updatedBudget.getMonth()).isPresent();
            if (monthTaken) {
                throw new RuntimeException("Budget already exists for month: " + updatedBudget.getMonth());
            }
        }

        existing.setMonth(updatedBudget.getMonth());
        existing.setLimitAmount(updatedBudget.getLimitAmount());
        return budgetRepository.save(existing);
    }

    public Budget getBudgetForUserAndMonth(Long userId, String month) {
        return budgetRepository.findByUserIdAndMonth(userId, month).orElseThrow(() -> new RuntimeException("Budget not found for user id: " + userId + " and month: " + month));
    }   
    public double getSpentAmount(Long userId, String month) {
        return transactionRepository.findByAccountUserId(userId).stream()
        .filter(t -> t.getType().equals("EXPENSE"))
        .filter(t -> t.getDate().toString().startsWith(month))
        .mapToDouble(t -> t.getAmount()).sum(); 
    }
    public boolean isOverBudget(Long userId, String month) {
        Budget budget = getBudgetForUserAndMonth(userId, month);
        double spent = getSpentAmount(userId, month);
        return spent > budget.getLimitAmount();
    }
}

