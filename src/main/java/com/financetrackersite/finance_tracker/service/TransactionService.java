package com.financetrackersite.finance_tracker.service;

import com.financetrackersite.finance_tracker.entity.Account;
import com.financetrackersite.finance_tracker.entity.Transaction;
import com.financetrackersite.finance_tracker.repository.AccountRepository;
import com.financetrackersite.finance_tracker.repository.TransactionRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class TransactionService {
    private final AccountRepository accountRepository;
    private final TransactionRepository transactionRepository;
    
    public TransactionService(AccountRepository accountRepository, TransactionRepository transactionRepository) {
        this.accountRepository= accountRepository;                             
        this.transactionRepository = transactionRepository;
    }
    public List<Transaction> getAllTransactions() {
        return transactionRepository.findAll();
    }
    public List<Transaction> getTransactionsByUser(Long userId) { // new addition
    return transactionRepository.findByAccountUserId(userId);
}
    public List<Transaction> getTransactionsByAccountId(Long accountId) {
        return transactionRepository.findByAccountId(accountId);
    }

    private void applyTransactionToBalance(Account account, String type, Double amount) {
        switch (type) {
            case "EXPENSE" -> account.setBalance(account.getBalance() - amount);
            case "INCOME" -> account.setBalance(account.getBalance() + amount);
            default -> throw new RuntimeException("Invalid transaction type: " + type);
        }
    }

    public Transaction getTransactionById(Long id) {
        return transactionRepository.findById(id).orElseThrow(() -> new RuntimeException("Transaction not found with id: " + id));
    }
    public Transaction createTransaction(Long accountId, Transaction transaction) {
        Account account = accountRepository.findById(accountId).orElseThrow(() -> new RuntimeException("Accound not found with id: "+ accountId));
        transaction.setAccount(account);
        applyTransactionToBalance(account, transaction.getType(), transaction.getAmount());
        accountRepository.save(account); 
        return transactionRepository.save(transaction);
    }
    public void deleteTransaction(Long id) {
        Transaction existing = transactionRepository.findById(id).orElseThrow(() -> new RuntimeException("Transaction not found with id: "+ id));
        Account account = existing.getAccount();
        applyTransactionToBalance(account, existing.getType(), -(existing.getAmount()));
        accountRepository.save(account);

        transactionRepository.deleteById(id);
    }
    public Transaction updateTransaction(Long id, Transaction updatedTransaction) {
        Transaction existing = transactionRepository.findById(id).orElseThrow(() -> new RuntimeException("Transaction not found with id: " + id));
        // reverse the old transaction 
        Account account = existing.getAccount();

        applyTransactionToBalance(account, existing.getType(), -(existing.getAmount())); // minus so we reverse it
        applyTransactionToBalance(account, updatedTransaction.getType(), updatedTransaction.getAmount());

        existing.setType(updatedTransaction.getType());
        existing.setAmount(updatedTransaction.getAmount());
        existing.setDescription(updatedTransaction.getDescription());
        existing.setDate(updatedTransaction.getDate());

        accountRepository.save(account); // save the account with the updated balance
        return transactionRepository.save(existing);
    }
}