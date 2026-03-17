package com.financetrackersite.finance_tracker.service;

import com.financetrackersite.finance_tracker.entity.Account;
import com.financetrackersite.finance_tracker.entity.User;
import com.financetrackersite.finance_tracker.repository.AccountRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class AccountService {

    private final AccountRepository accountRepository;
    private final UserService userService;

    public AccountService(AccountRepository accountRepository, UserService userService) {
        this.accountRepository = accountRepository;
        this.userService = userService;
    }
    
    public List<Account> getAllAccounts() { // this returns all accounts in the system
        return accountRepository.findAll();
    }
    public List<Account> getAccountsByUserId(Long userId) { // this returns the accounts of one user
        return accountRepository.findByUserId(userId);
    }

    public Account getAccountById(Long id) {
        return accountRepository.findById(id).orElseThrow(() -> new RuntimeException("Account not found with id: " + id));
    }
    public Account createAccount(Long userId, Account account) {
        User user = userService.getUserById(userId);
        account.setUser(user);
        return accountRepository.save(account);
    }
    public void deleteAccount(Long id) {
        accountRepository.deleteById(id);

    }
     public Account updateAccount(Long id, Account updatedAccount) {
        Account existing = accountRepository.findById(id).orElseThrow(() -> new RuntimeException("Account not found with id: "+ id));
        existing.setAccountName(updatedAccount.getAccountName());
        existing.setAccountType(updatedAccount.getAccountType());
        existing.setBalance(updatedAccount.getBalance());
        return accountRepository.save(existing);
    }
}

