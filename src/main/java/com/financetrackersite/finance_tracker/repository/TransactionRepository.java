package com.financetrackersite.finance_tracker.repository;

import com.financetrackersite.finance_tracker.entity.Transaction;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface TransactionRepository extends JpaRepository<Transaction, Long> { // inherits  from jparepository
    List<Transaction> findByAccountId(Long accountId);
    List<Transaction> findByAccountUserId(Long userId);
     // needs both of these
}