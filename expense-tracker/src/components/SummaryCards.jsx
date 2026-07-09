import React from 'react';
import { useExpenses } from '../context/ExpenseContext.jsx';
import { calculateTotals } from '../utils/calculations.js';
import { formatCurrency } from '../utils/formatCurrency.js';
import { 
  DollarSign, 
  ArrowUpRight, 
  ArrowDownRight, 
  TrendingUp, 
  PiggyBank 
} from 'lucide-react';

export default function SummaryCards() {
  const { transactions, currency } = useExpenses();
  const { balance, income, expenses, savings } = calculateTotals(transactions);

  const cards = [
    {
      title: 'Total Balance',
      amount: balance,
      color: balance >= 0 ? 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/20' : 'text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/20',
      icon: TrendingUp,
      borderColor: 'border-l-4 border-l-indigo-500'
    },
    {
      title: 'Total Income',
      amount: income,
      color: 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/20',
      icon: ArrowUpRight,
      borderColor: 'border-l-4 border-l-emerald-500'
    },
    {
      title: 'Total Expenses',
      amount: expenses,
      color: 'text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/20',
      icon: ArrowDownRight,
      borderColor: 'border-l-4 border-l-rose-500'
    },
    {
      title: 'Total Savings',
      amount: savings,
      color: 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/20',
      icon: PiggyBank,
      borderColor: 'border-l-4 border-l-blue-500'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.title}
            className={`bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800 ${card.borderColor} transition-all hover:shadow-md`}
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-gray-500 dark:text-gray-400">
                {card.title}
              </span>
              <div className={`p-2.5 rounded-xl ${card.color}`}>
                <Icon className="h-5 w-5" />
              </div>
            </div>
            <div className="mt-4">
              <h3 className="text-2xl font-bold font-mono text-gray-900 dark:text-white tracking-tight">
                {formatCurrency(card.amount, currency)}
              </h3>
            </div>
          </div>
        );
      })}
    </div>
  );
}
