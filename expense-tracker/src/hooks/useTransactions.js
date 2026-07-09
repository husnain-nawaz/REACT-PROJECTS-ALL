import { useState, useMemo } from 'react';
import { useExpenses } from '../context/ExpenseContext.jsx';

export const useTransactions = () => {
  const { transactions } = useExpenses();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [sortBy, setSortBy] = useState('date'); // 'date' or 'amount'
  const [sortOrder, setSortOrder] = useState('desc'); // 'asc' or 'desc'

  const filteredAndSortedTransactions = useMemo(() => {
    let result = [...transactions];

    // 1. Search filter (by title or notes)
    if (search.trim()) {
      const query = search.toLowerCase();
      result = result.filter(tx => 
        tx.title.toLowerCase().includes(query) || 
        (tx.notes && tx.notes.toLowerCase().includes(query))
      );
    }

    // 2. Type filter
    if (typeFilter !== 'all') {
      result = result.filter(tx => tx.type === typeFilter);
    }

    // 3. Category filter
    if (categoryFilter !== 'all') {
      result = result.filter(tx => tx.category === categoryFilter);
    }

    // 4. Sorting
    result.sort((a, b) => {
      let comparison = 0;
      if (sortBy === 'date') {
        comparison = new Date(a.date) - new Date(b.date);
      } else if (sortBy === 'amount') {
        comparison = parseFloat(a.amount) - parseFloat(b.amount);
      }

      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return result;
  }, [transactions, search, categoryFilter, typeFilter, sortBy, sortOrder]);

  return {
    search,
    setSearch,
    categoryFilter,
    setCategoryFilter,
    typeFilter,
    setTypeFilter,
    sortBy,
    setSortBy,
    sortOrder,
    setSortOrder,
    transactions: filteredAndSortedTransactions
  };
};
