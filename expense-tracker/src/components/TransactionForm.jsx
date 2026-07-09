import React, { useState, useEffect } from 'react';
import { useExpenses } from '../context/ExpenseContext.jsx';
import { PlusCircle, Save, X } from 'lucide-react';

export default function TransactionForm({ transactionToEdit, onCancel }) {
  const { categories, addTransaction, updateTransaction } = useExpenses();

  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('expense');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  // Pre-fill fields if we are editing
  useEffect(() => {
    if (transactionToEdit) {
      setTitle(transactionToEdit.title);
      setAmount(transactionToEdit.amount);
      setType(transactionToEdit.type);
      setCategory(transactionToEdit.category);
      setDate(transactionToEdit.date);
      setNotes(transactionToEdit.notes || '');
    } else {
      // Clear fields for a new entry
      setTitle('');
      setAmount('');
      setType('expense');
      setCategory('');
      setDate(new Date().toISOString().split('T')[0]);
      setNotes('');
    }
    setError('');
  }, [transactionToEdit]);

  // Set default category when type or category changes
  useEffect(() => {
    if (!transactionToEdit) {
      setCategory('');
    }
  }, [type]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !amount || !category || !date) {
      setError('Please fill in all required fields (Title, Amount, Category, Date).');
      return;
    }

    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      setError('Amount must be a valid number greater than zero.');
      return;
    }

    const txData = {
      title: title.trim(),
      amount: numAmount,
      type,
      category,
      date,
      notes: notes.trim()
    };

    if (transactionToEdit) {
      updateTransaction({ ...txData, id: transactionToEdit.id });
    } else {
      addTransaction(txData);
      // Clear form after adding
      setTitle('');
      setAmount('');
      setNotes('');
    }

    setError('');
    if (onCancel) onCancel(); // Close form or edit modal if callback provided
  };

  return (
    <form
      onSubmit={handleSubmit}
      id="transaction-form"
      className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800 space-y-4"
    >
      <h3 className="text-base font-bold text-gray-900 dark:text-white tracking-tight flex items-center justify-between">
        <span>{transactionToEdit ? 'Edit Transaction' : 'Quick Add Transaction'}</span>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            id="form-cancel-btn"
            className="p-1 rounded-lg text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-600 dark:hover:text-gray-300"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </h3>

      {error && (
        <p className="text-xs text-rose-500 font-medium bg-rose-50 dark:bg-rose-950/20 p-2.5 rounded-lg border border-rose-100/30">
          {error}
        </p>
      )}

      <div className="space-y-3.5">
        
        {/* Title */}
        <div>
          <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1">
            TITLE <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            id="tx-title-input"
            className="w-full px-3 py-2 text-sm rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50 text-gray-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white dark:focus:bg-gray-800 transition-all"
            placeholder="e.g. Weekly Grocery"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          {/* Amount */}
          <div>
            <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1">
              AMOUNT <span className="text-rose-500">*</span>
            </label>
            <input
              type="number"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              id="tx-amount-input"
              className="w-full px-3 py-2 text-sm font-mono rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50 text-gray-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white dark:focus:bg-gray-800 transition-all"
              placeholder="0.00"
              min="0.01"
            />
          </div>

          {/* Type Toggle */}
          <div>
            <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1">
              TYPE <span className="text-rose-500">*</span>
            </label>
            <div className="grid grid-cols-2 bg-gray-50 dark:bg-gray-800 p-1 rounded-xl border border-gray-100 dark:border-gray-800/40">
              <button
                type="button"
                onClick={() => setType('expense')}
                id="tx-type-expense-btn"
                className={`py-1.5 rounded-lg text-xs font-bold transition-all ${
                  type === 'expense'
                    ? 'bg-rose-500 text-white shadow-sm'
                    : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                Expense
              </button>
              <button
                type="button"
                onClick={() => setType('income')}
                id="tx-type-income-btn"
                className={`py-1.5 rounded-lg text-xs font-bold transition-all ${
                  type === 'income'
                    ? 'bg-emerald-500 text-white shadow-sm'
                    : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                Income
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {/* Category */}
          <div>
            <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1">
              CATEGORY <span className="text-rose-500">*</span>
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              id="tx-category-select"
              className="w-full px-3 py-2 text-sm rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50 text-gray-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white dark:focus:bg-gray-800 transition-all"
            >
              <option value="" disabled>Select category</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.name}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          {/* Date */}
          <div>
            <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1">
              DATE <span className="text-rose-500">*</span>
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              id="tx-date-input"
              className="w-full px-3 py-2 text-sm rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50 text-gray-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white dark:focus:bg-gray-800 transition-all"
            />
          </div>
        </div>

        {/* Notes */}
        <div>
          <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1">
            NOTES
          </label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            id="tx-notes-input"
            className="w-full px-3 py-2 text-sm rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50 text-gray-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white dark:focus:bg-gray-800 transition-all"
            placeholder="Add optional notes..."
            rows="2"
          />
        </div>
      </div>

      <button
        type="submit"
        id="tx-submit-btn"
        className="w-full mt-2 py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-bold shadow-sm transition-all flex items-center justify-center gap-2"
      >
        {transactionToEdit ? (
          <>
            <Save className="h-4 w-4" />
            <span>Save Changes</span>
          </>
        ) : (
          <>
            <PlusCircle className="h-4 w-4" />
            <span>Add Transaction</span>
          </>
        )}
      </button>
    </form>
  );
}
