package com.financetrackersite.finance_tracker.controller;

import com.financetrackersite.finance_tracker.entity.User;
import com.financetrackersite.finance_tracker.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/users") // sets the base url for all endpoints in class
public class UserController {
    private final UserService userService;
    
    public UserController(UserService userService) {
        this.userService = userService;
    }
    
    @GetMapping
    public List<User> getAllUsers() {
        return userService.getAllUsers();
    }

    @GetMapping("/{id}") // get /api/users/1 or /api/users/2 etc
    public ResponseEntity<User> getUserById(@PathVariable Long id) { // @PathVariable means that the id in the url will be passed as a parameter
        User user = userService.getUserById(id);
        return ResponseEntity.ok(user);

    }
    @PostMapping  // post creates something new
    public ResponseEntity<User> createUser(@RequestBody User user) {
        return ResponseEntity.ok(userService.createUser(user));
    }
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable Long id) {
        userService.deleteUser(id);
        return ResponseEntity.noContent().build();
    }
    @PutMapping("/{id}")  // put updates someting existing
    public ResponseEntity<User> updateUser(@PathVariable Long id, @RequestBody User user) {
        return ResponseEntity.ok(userService.updateUser(id, user));
    }
}