import axios from 'axios';

const API = axios.create({
     baseURL: import.meta.env.VITE_API_URL
});

// Users
export const getUsers = () => API.get('/users');
export const getUserById = (id) => API.get(`/users/${id}`);
export const createUser = (user) => API.post('/users', user);
export const updateUser = (id, user) => API.put(`/users/${id}`, user);
export const deleteUser = (id) => API.delete(`/users/${id}`);

// Accounts
export const getAccountsByUser = (userId) => API.get(`/users/${userId}/accounts`);
export const getAccountById = (userId, accountId) => API.get(`/users/${userId}/accounts/${accountId}`);
export const createAccount = (userId, account) => API.post(`/users/${userId}/accounts`, account);
export const updateAccount = (userId, accountId, account) => API.put(`/users/${userId}/accounts/${accountId}`, account);
export const deleteAccount = (userId, accountId) => API.delete(`/users/${userId}/accounts/${accountId}`);

// Transactions
export const getTransactionsByAccount = (userId, accountId) => API.get(`/users/${userId}/accounts/${accountId}/transactions`);
export const createTransaction = (userId, accountId, transaction) => API.post(`/users/${userId}/accounts/${accountId}/transactions`, transaction);
export const updateTransaction = (userId, accountId, transactionId, transaction) => API.put(`/users/${userId}/accounts/${accountId}/transactions/${transactionId}`, transaction);
export const deleteTransaction = (userId, accountId, transactionId) => API.delete(`/users/${userId}/accounts/${accountId}/transactions/${transactionId}`);

// Budgets
export const getBudgetsByUser = (userId) => API.get(`/users/${userId}/budgets`);
export const getBudgetByMonth = (userId, month) => API.get(`/users/${userId}/budgets/${month}`);
export const getBudgetStatus = (userId, month) => API.get(`/users/${userId}/budgets/${month}/status`);
export const createBudget = (userId, budget) => API.post(`/users/${userId}/budgets`, budget);
export const updateBudget = (userId, budgetId, budget) => API.put(`/users/${userId}/budgets/${budgetId}`, budget);
export const deleteBudget = (userId, budgetId) => API.delete(`/users/${userId}/budgets/${budgetId}`);

// Categories
export const getCategories = () => API.get('/categories');
export const createCategory = (category) => API.post('/categories', category);
export const deleteCategory = (id) => API.delete(`/categories/${id}`);