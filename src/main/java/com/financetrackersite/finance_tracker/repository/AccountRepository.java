package com.financetrackersite.finance_tracker.repository;

import com.financetrackersite.finance_tracker.entity.Account;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository // bean that can talk to the database
public interface AccountRepository extends JpaRepository<Account, Long> { // inherits everything from jparepository
    List<Account> findByUserId(Long userId);
}



    

