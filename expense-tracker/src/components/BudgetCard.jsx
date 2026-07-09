import React, { useState } from 'react';
import { useExpenses } from '../context/ExpenseContext.jsx';
import { calculateTotals } from '../utils/calculations.js';
import { formatCurrency } from '../utils/formatCurrency.js';
import { PiggyBank, Edit2, AlertCircle, CheckCircle } from 'lucide-react';

export default function BudgetCard() {
  const { budget, setBudget, transactions, currency } = useExpenses();
  const { expenses } = calculateTotals(transactions);
  const [isEditing, setIsEditing] = useState(false);
  const [tempBudget, setTempBudget] = useState(budget);

  const spentPercent = budget > 0 ? (expenses / budget) * 100 : 0;
  const isOverBudget = expenses > budget;
  const remaining = budget - expenses;

  const handleSave = () => {
    const val = parseFloat(tempBudget);
    if (!isNaN(val) && val >= 0) {
      setBudget(val);
      setIsEditing(false);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800 transition-all hover:shadow-md">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400 p-2.5 rounded-xl">
            <PiggyBank className="h-5 w-5" />
          </div>
          <h2 className="font-semibold text-gray-800 dark:text-gray-200">
            Monthly Budget
          </h2>
        </div>

        {isEditing ? (
          <div className="flex items-center gap-2">
            <input
              type="number"
              value={tempBudget}
              onChange={(e) => setTempBudget(e.target.value)}
              id="budget-edit-input"
              className="w-24 px-2 py-1 text-sm font-mono border rounded bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              min="0"
            />
            <button
              onClick={handleSave}
              id="budget-save-btn"
              className="text-xs px-2.5 py-1.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-semibold"
            >
              Save
            </button>
          </div>
        ) : (
          <button
            onClick={() => {
              setTempBudget(budget);
              setIsEditing(true);
            }}
            id="budget-edit-toggle-btn"
            className="p-2 text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            title="Edit Budget"
          >
            <Edit2 className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="mt-5 grid grid-cols-2 gap-4">
        <div>
          <p className="text-xs text-gray-400 dark:text-gray-500 font-medium">BUDGET LIMIT</p>
          <p className="text-xl font-bold font-mono text-gray-900 dark:text-white mt-1">
            {formatCurrency(budget, currency)}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-400 dark:text-gray-500 font-medium">REMAINING</p>
          <p className={`text-xl font-bold font-mono mt-1 ${isOverBudget ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400'}`}>
            {formatCurrency(remaining, currency)}
          </p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mt-5">
        <div className="flex justify-between text-xs font-mono text-gray-500 dark:text-gray-400 mb-1.5">
          <span>{spentPercent.toFixed(1)}% spent</span>
          <span>{formatCurrency(expenses, currency)} total spending</span>
        </div>
        <div className="w-full bg-gray-100 dark:bg-gray-800 h-3 rounded-full overflow-hidden">
          <div
            className={`h-full transition-all duration-500 ${
              isOverBudget
                ? 'bg-gradient-to-r from-rose-500 to-red-600'
                : spentPercent > 85
                ? 'bg-gradient-to-r from-amber-500 to-orange-500'
                : 'bg-gradient-to-r from-indigo-500 to-indigo-600'
            }`}
            style={{ width: `${Math.min(spentPercent, 100)}%` }}
          />
        </div>
      </div>

      {/* Warning Alerts */}
      <div className="mt-4">
        {isOverBudget ? (
          <div className="flex items-center gap-2 text-xs bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400 px-3 py-2.5 rounded-xl font-medium border border-rose-100/30">
            <AlertCircle className="h-4 w-4 flex-shrink-0" />
            <span>Warning: You have exceeded your budget limit!</span>
          </div>
        ) : spentPercent >= 85 ? (
          <div className="flex items-center gap-2 text-xs bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400 px-3 py-2.5 rounded-xl font-medium border border-amber-100/30">
            <AlertCircle className="h-4 w-4 flex-shrink-0" />
            <span>Watch out: You have spent 85%+ of your budget!</span>
          </div>
        ) : (
          <div className="flex items-center gap-2 text-xs bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 px-3 py-2.5 rounded-xl font-medium border border-emerald-100/30">
            <CheckCircle className="h-4 w-4 flex-shrink-0" />
            <span>Your spending is within safe budget boundaries.</span>
          </div>
        )}
      </div>
    </div>
  );
}
