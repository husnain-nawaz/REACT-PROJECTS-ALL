import React from 'react';
import { useExpenses } from '../context/ExpenseContext.jsx';
import { getHighestTransaction, getAverageMonthlySpending, calculateTotals } from '../utils/calculations.js';
import { formatCurrency } from '../utils/formatCurrency.js';
import MonthlyChart from '../components/MonthlyChart.jsx';
import IncomeExpenseChart from '../components/IncomeExpenseChart.jsx';
import CategoryPieChart from '../components/CategoryPieChart.jsx';
import { 
  TrendingDown, 
  TrendingUp, 
  Calculator, 
  FileSpreadsheet, 
  ArrowUpRight, 
  ArrowDownRight 
} from 'lucide-react';

export default function Analytics() {
  const { transactions, currency } = useExpenses();

  const highestExpenseTx = getHighestTransaction(transactions, 'expense');
  const highestIncomeTx = getHighestTransaction(transactions, 'income');
  const avgMonthlySpending = getAverageMonthlySpending(transactions);

  const stats = [
    {
      title: 'Highest Expense',
      value: formatCurrency(highestExpenseTx.amount, currency),
      desc: highestExpenseTx.title || 'No data',
      icon: ArrowDownRight,
      color: 'text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/20'
    },
    {
      title: 'Highest Income',
      value: formatCurrency(highestIncomeTx.amount, currency),
      desc: highestIncomeTx.title || 'No data',
      icon: ArrowUpRight,
      color: 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/20'
    },
    {
      title: 'Avg. Monthly Spending',
      value: formatCurrency(avgMonthlySpending, currency),
      desc: 'Aggregate monthly expenses',
      icon: Calculator,
      color: 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/20'
    },
    {
      title: 'Total Transactions',
      value: transactions.length,
      desc: 'All recorded entries',
      icon: FileSpreadsheet,
      color: 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/20'
    }
  ];

  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold font-sans tracking-tight text-gray-950 dark:text-white">
          Financial Analytics
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Visualize cashflow trends, spending by category, and peak financial performance metrics.
        </p>
      </div>

      {/* Statistics Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.title}
              className="bg-white dark:bg-gray-900 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-800 transition-all hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                  {stat.title}
                </span>
                <div className={`p-2 rounded-lg ${stat.color}`}>
                  <Icon className="h-4.5 w-4.5" />
                </div>
              </div>
              <div className="mt-3.5">
                <h3 className="text-xl font-bold font-mono text-gray-900 dark:text-white">
                  {stat.value}
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 truncate">
                  {stat.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Visual Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Income vs Expenses Trend */}
        <div className="lg:col-span-2">
          <IncomeExpenseChart />
        </div>

        {/* Expenses by Category Pie Chart */}
        <div>
          <CategoryPieChart />
        </div>

        {/* Monthly Expenses Bar Chart */}
        <div>
          <MonthlyChart />
        </div>

      </div>

    </div>
  );
}
