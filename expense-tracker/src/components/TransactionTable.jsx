import React, { useState } from 'react';
import { useExpenses } from '../context/ExpenseContext.jsx';
import { formatCurrency } from '../utils/formatCurrency.js';
import { Edit2, Trash2, Calendar, Tag, AlertTriangle } from 'lucide-react';

export default function TransactionTable({ transactions, onEdit }) {
  const { deleteTransaction, currency } = useExpenses();
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  const handleDeleteClick = (id) => {
    setDeleteConfirmId(id);
  };

  const handleConfirmDelete = () => {
    deleteTransaction(deleteConfirmId);
    setDeleteConfirmId(null);
  };

  const handleCancelDelete = () => {
    setDeleteConfirmId(null);
  };

  if (transactions.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 border border-gray-100 dark:border-gray-800 text-center">
        <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">
          No transactions found matching your criteria.
        </p>
      </div>
    );
  }

  return (
    <div className="relative">
      
      {/* State-based custom Delete Confirmation Modal */}
      {deleteConfirmId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 rounded-2xl max-w-sm w-full p-6 shadow-xl animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center gap-3 text-amber-600 dark:text-amber-400 mb-3">
              <AlertTriangle className="h-6 w-6 flex-shrink-0" />
              <h3 className="font-bold text-lg text-gray-900 dark:text-white">Delete Transaction</h3>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-5">
              Are you sure you want to delete this transaction? This action is permanent and cannot be undone.
            </p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={handleCancelDelete}
                id="cancel-delete-btn"
                className="px-4 py-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 font-semibold text-xs rounded-xl transition-all"
              >
                No, Keep It
              </button>
              <button
                onClick={handleConfirmDelete}
                id="confirm-delete-btn"
                className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-semibold text-xs rounded-xl transition-all"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile-friendly List (shown on small screens) */}
      <div className="grid grid-cols-1 gap-4 sm:hidden">
        {transactions.map((tx) => (
          <div
            key={tx.id}
            className={`bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl p-4 shadow-sm transition-all hover:shadow-md border-l-4 ${
              tx.type === 'income' ? 'border-l-emerald-500' : 'border-l-rose-500'
            }`}
          >
            <div className="flex items-start justify-between">
              <div>
                <h4 className="font-bold text-sm text-gray-900 dark:text-white">
                  {tx.title}
                </h4>
                
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500 dark:text-gray-400 mt-1">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {tx.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Tag className="h-3 w-3" />
                    {tx.category}
                  </span>
                </div>
                
                {tx.notes && (
                  <p className="text-xs text-gray-400 dark:text-gray-500 italic mt-1.5 border-t border-gray-50 dark:border-gray-800/40 pt-1">
                    {tx.notes}
                  </p>
                )}
              </div>
              
              <div className="text-right">
                <p className={`font-mono font-bold text-sm ${
                  tx.type === 'income' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                }`}>
                  {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount, currency)}
                </p>
                
                <div className="flex items-center gap-2 mt-3.5 justify-end">
                  <button
                    onClick={() => onEdit(tx)}
                    id={`mobile-edit-${tx.id}`}
                    className="p-1.5 text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                    title="Edit"
                  >
                    <Edit2 className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDeleteClick(tx.id)}
                    id={`mobile-delete-${tx.id}`}
                    className="p-1.5 text-gray-400 hover:text-rose-600 dark:hover:text-rose-400 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                    title="Delete"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop Grid / Table (hidden on mobile) */}
      <div className="hidden sm:block overflow-x-auto bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl shadow-sm transition-all">
        <table className="w-full text-left border-collapse min-w-[600px]">
          <thead>
            <tr className="border-b border-gray-100 dark:border-gray-800 text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider bg-gray-50 dark:bg-gray-850/50">
              <th className="py-3.5 px-5">Date</th>
              <th className="py-3.5 px-5">Title</th>
              <th className="py-3.5 px-5">Category</th>
              <th className="py-3.5 px-5">Type</th>
              <th className="py-3.5 px-5 text-right">Amount</th>
              <th className="py-3.5 px-5 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
            {transactions.map((tx) => (
              <tr
                key={tx.id}
                className="hover:bg-gray-50/50 dark:hover:bg-gray-850/20 text-sm transition-colors group"
              >
                {/* Date */}
                <td className="py-4 px-5 text-gray-500 dark:text-gray-400 font-mono text-xs">
                  {tx.date}
                </td>
                
                {/* Title & Notes */}
                <td className="py-4 px-5">
                  <div className="font-semibold text-gray-900 dark:text-white">
                    {tx.title}
                  </div>
                  {tx.notes && (
                    <div className="text-xs text-gray-400 dark:text-gray-500 italic mt-0.5 max-w-[200px] truncate" title={tx.notes}>
                      {tx.notes}
                    </div>
                  )}
                </td>
                
                {/* Category */}
                <td className="py-4 px-5">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
                    {tx.category}
                  </span>
                </td>
                
                {/* Type Badge */}
                <td className="py-4 px-5">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${
                    tx.type === 'income'
                      ? 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400'
                      : 'bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400'
                  }`}>
                    {tx.type === 'income' ? 'Income' : 'Expense'}
                  </span>
                </td>
                
                {/* Amount */}
                <td className="py-4 px-5 text-right font-bold font-mono">
                  <span className={
                    tx.type === 'income' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                  }>
                    {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount, currency)}
                  </span>
                </td>
                
                {/* Actions */}
                <td className="py-4 px-5">
                  <div className="flex items-center justify-center gap-2">
                    <button
                      onClick={() => onEdit(tx)}
                      id={`desktop-edit-${tx.id}`}
                      className="p-1.5 text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors"
                      title="Edit Transaction"
                    >
                      <Edit2 className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteClick(tx.id)}
                      id={`desktop-delete-${tx.id}`}
                      className="p-1.5 text-gray-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors"
                      title="Delete Transaction"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
