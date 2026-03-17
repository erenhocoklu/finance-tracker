package com.financetrackersite.finance_tracker.repository;

import com.financetrackersite.finance_tracker.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository

public interface UserRepository extends JpaRepository<User, Long> { // inherits stuff 
    // custom querry methods
    boolean existsByEmail(String email);
}

// findAll ()
// findById (id)
// save (entity)
// deleteById (id)



// epic positives = if we switch from mysql to postgressql we dont have to do anything 
// boiler plate so we dont write any actual sql