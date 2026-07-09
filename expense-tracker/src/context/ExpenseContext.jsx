import React, { createContext, useContext, useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage.js';
import { DEFAULT_CATEGORIES } from '../data/categories.js';

const ExpenseContext = createContext();

const initialTransactions = [
  {
    id: 'tx-1',
    title: 'Monthly Salary',
    amount: 5000,
    type: 'income',
    category: 'Salary',
    date: '2026-07-01',
    notes: 'Primary job deposit'
  },
  {
    id: 'tx-2',
    title: 'Weekly Groceries',
    amount: 180.50,
    type: 'expense',
    category: 'Food',
    date: '2026-07-02',
    notes: 'Supermarket shopping'
  },
  {
    id: 'tx-3',
    title: 'Electricity & Gas Bill',
    amount: 145.00,
    type: 'expense',
    category: 'Bills',
    date: '2026-07-03',
    notes: 'Utility company auto-pay'
  },
  {
    id: 'tx-4',
    title: 'Freelance UI Design',
    amount: 1250.00,
    type: 'income',
    category: 'Freelancing',
    date: '2026-07-04',
    notes: 'Completed landing page project'
  },
  {
    id: 'tx-5',
    title: 'Cineworld Movie Night',
    amount: 35.00,
    type: 'expense',
    category: 'Entertainment',
    date: '2026-07-05',
    notes: 'Tickets and snacks'
  },
  {
    id: 'tx-6',
    title: 'React Course',
    amount: 50.00,
    type: 'expense',
    category: 'Education',
    date: '2026-07-06',
    notes: 'Advanced frontend certificate'
  },
  {
    id: 'tx-7',
    title: 'Uber Rides',
    amount: 28.40,
    type: 'expense',
    category: 'Transport',
    date: '2026-07-07',
    notes: 'Commute to downtown'
  }
];

export const ExpenseProvider = ({ children }) => {
  const [transactions, setTransactions] = useLocalStorage('expense-tracker-transactions', initialTransactions);
  const [categories, setCategories] = useLocalStorage('expense-tracker-categories', DEFAULT_CATEGORIES);
  const [budget, setBudget] = useLocalStorage('expense-tracker-budget', 2000);
  const [currency, setCurrency] = useLocalStorage('expense-tracker-currency', 'USD');

  // Transaction Operations
  const addTransaction = (transaction) => {
    const newTx = {
      ...transaction,
      id: `tx-${Date.now()}`
    };
    setTransactions(prev => [newTx, ...prev]);
  };

  const updateTransaction = (updatedTx) => {
    setTransactions(prev => prev.map(tx => tx.id === updatedTx.id ? updatedTx : tx));
  };

  const deleteTransaction = (id) => {
    setTransactions(prev => prev.filter(tx => tx.id !== id));
  };

  // Category Operations
  const addCategory = (catName, color = '#6366f1', icon = 'Sparkles') => {
    const exists = categories.some(cat => cat.name.toLowerCase() === catName.toLowerCase());
    if (exists) return { success: false, error: 'Category already exists' };

    const newCat = {
      id: `cat-${Date.now()}`,
      name: catName,
      color,
      icon,
      isCustom: true
    };
    setCategories(prev => [...prev, newCat]);
    return { success: true };
  };

  const deleteCategory = (id) => {
    const categoryToDelete = categories.find(cat => cat.id === id);
    if (!categoryToDelete) return;

    // Disallow deleting system categories if we want to protect defaults (though instructions say allow custom category deletes)
    if (!categoryToDelete.isCustom) {
      // Allow custom categories to be deleted
      return { success: false, error: 'Cannot delete default system categories.' };
    }

    setCategories(prev => prev.filter(cat => cat.id !== id));
    return { success: true };
  };

  return (
    <ExpenseContext.Provider value={{
      transactions,
      addTransaction,
      updateTransaction,
      deleteTransaction,
      categories,
      addCategory,
      deleteCategory,
      budget,
      setBudget,
      currency,
      setCurrency
    }}>
      {children}
    </ExpenseContext.Provider>
  );
};

export const useExpenses = () => {
  const context = useContext(ExpenseContext);
  if (!context) {
    throw new Error('useExpenses must be used within an ExpenseProvider');
  }
  return context;
};
