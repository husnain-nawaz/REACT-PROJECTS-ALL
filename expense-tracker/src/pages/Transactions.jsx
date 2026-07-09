import React, { useState } from 'react';
import { useExpenses } from '../context/ExpenseContext.jsx';
import { useTransactions } from '../hooks/useTransactions.js';
import SearchBar from '../components/SearchBar.jsx';
import FilterBar from '../components/FilterBar.jsx';
import TransactionTable from '../components/TransactionTable.jsx';
import TransactionForm from '../components/TransactionForm.jsx';
import { PlusCircle, SlidersHorizontal, X } from 'lucide-react';

export default function Transactions() {
  const { categories } = useExpenses();
  const {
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
    transactions: filteredTransactions
  } = useTransactions();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [showFilters, setShowFilters] = useState(false);

  const handleEdit = (tx) => {
    setEditingTransaction(tx);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingTransaction(null);
  };

  return (
    <div className="space-y-6 relative">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-sans tracking-tight text-gray-950 dark:text-white">
            Transactions History
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Search, filter, edit, and export your income and expense entries.
          </p>
        </div>

        <button
          onClick={() => {
            setEditingTransaction(null);
            setIsFormOpen(true);
          }}
          id="open-add-transaction-modal-btn"
          className="self-start sm:self-center py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-bold shadow-sm transition-all flex items-center gap-2"
        >
          <PlusCircle className="h-5 w-5" />
          <span>Add Transaction</span>
        </button>
      </div>

      {/* Search and Filters Toggle */}
      <div className="flex flex-col md:flex-row gap-3 items-center">
        <SearchBar value={search} onChange={setSearch} />
        
        <button
          onClick={() => setShowFilters(prev => !prev)}
          id="toggle-filters-btn"
          className={`w-full md:w-auto flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-semibold transition-all ${
            showFilters || categoryFilter !== 'all' || typeFilter !== 'all'
              ? 'bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400 border-indigo-200 dark:border-indigo-800'
              : 'bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-800 hover:bg-gray-50'
          }`}
        >
          <SlidersHorizontal className="h-4 w-4" />
          <span>Filters {categoryFilter !== 'all' || typeFilter !== 'all' ? '(Active)' : ''}</span>
        </button>
      </div>

      {/* Filter Options */}
      {(showFilters || categoryFilter !== 'all' || typeFilter !== 'all') && (
        <FilterBar
          categoryFilter={categoryFilter}
          setCategoryFilter={setCategoryFilter}
          typeFilter={typeFilter}
          setTypeFilter={setTypeFilter}
          sortBy={sortBy}
          setSortBy={setSortBy}
          sortOrder={sortOrder}
          setSortOrder={setSortOrder}
          categories={categories}
        />
      )}

      {/* Table Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between text-xs text-gray-400 font-semibold uppercase tracking-wider">
          <span>Transactions ({filteredTransactions.length})</span>
        </div>
        
        <TransactionTable 
          transactions={filteredTransactions} 
          onEdit={handleEdit} 
        />
      </div>

      {/* Add/Edit Transaction Overlay Modal */}
      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="max-w-md w-full animate-in fade-in zoom-in-95 duration-150 relative">
            <TransactionForm
              transactionToEdit={editingTransaction}
              onCancel={handleCloseForm}
            />
          </div>
        </div>
      )}

    </div>
  );
}
