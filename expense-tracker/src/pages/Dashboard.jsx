import React, { useState } from 'react';
import { useExpenses } from '../context/ExpenseContext.jsx';
import SummaryCards from '../components/SummaryCards.jsx';
import BudgetCard from '../components/BudgetCard.jsx';
import CategoryPieChart from '../components/CategoryPieChart.jsx';
import TransactionForm from '../components/TransactionForm.jsx';
import TransactionTable from '../components/TransactionTable.jsx';
import { PlusCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const { transactions } = useExpenses();
  const [editingTransaction, setEditingTransaction] = useState(null);

  // Filter only top 5 recent transactions
  const recentTransactions = transactions.slice(0, 5);

  return (
    <div className="space-y-6">
      
      {/* Top Welcome / Greeting */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-sans tracking-tight text-gray-950 dark:text-white">
            Dashboard Overview
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Welcome back! Here is a summary of your personal finances and budget.
          </p>
        </div>
      </div>

      {/* Summary Cards */}
      <SummaryCards />

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Form & Budget Info (1/3 width) */}
        <div className="lg:col-span-1 space-y-6">
          <BudgetCard />
          <TransactionForm 
            transactionToEdit={editingTransaction} 
            onCancel={() => setEditingTransaction(null)} 
          />
        </div>

        {/* Right Column: Recent Transactions & Category Chart (2/3 width) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Category Pie Chart & Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <CategoryPieChart />
            
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800 flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                  Quick Tips
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                  Keeping your categories clean helps our analytics track where your money goes. 
                  Try to set a realistic monthly budget and monitor the remaining budget bar to avoid overspending!
                </p>
              </div>
              <div className="mt-6 border-t border-gray-100 dark:border-gray-800 pt-4 flex items-center justify-between">
                <span className="text-xs text-gray-400 font-medium">Total Transactions Logged</span>
                <span className="text-lg font-bold font-mono text-indigo-600 dark:text-indigo-400">
                  {transactions.length}
                </span>
              </div>
            </div>
          </div>

          {/* Recent Transactions List */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-gray-900 dark:text-white tracking-tight">
                Recent Transactions
              </h3>
              <Link
                to="/transactions"
                id="view-all-transactions-link"
                className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
              >
                <span>View All</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <TransactionTable 
              transactions={recentTransactions} 
              onEdit={(tx) => setEditingTransaction(tx)} 
            />
          </div>

        </div>

      </div>

    </div>
  );
}
