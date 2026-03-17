package com.financetrackersite.finance_tracker.service;

import com.financetrackersite.finance_tracker.entity.Category;
import com.financetrackersite.finance_tracker.repository.CategoryRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service 
public class CategoryService {
    private final CategoryRepository categoryRepository;

    public CategoryService(CategoryRepository categoryRepository) {
        this.categoryRepository = categoryRepository;
    }

    public List<Category> getAllCategories() {
        return categoryRepository.findAll();
    }

    public Category getCategoryById(Long id) {
        return categoryRepository.findById(id).orElseThrow(() -> new RuntimeException("Category not found with id: " + id));
    }
    public Category createCategory(Category category) {
        return categoryRepository.save(category);
    }
    public void deleteCategory(Long id){
        categoryRepository.deleteById(id);
    }
    public Category updateCategory(Long id, Category updatedCategory) {
        Category existing = categoryRepository.findById(id).orElseThrow(() -> new RuntimeException("Category not found with id: "+ id));
        existing.setName(updatedCategory.getName());
        return categoryRepository.save(existing);   
    }
}