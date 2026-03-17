package com.financetrackersite.finance_tracker.repository;

import com.financetrackersite.finance_tracker.entity.Category;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CategoryRepository extends JpaRepository<Category, Long> { // inhterits already existing libraries
}