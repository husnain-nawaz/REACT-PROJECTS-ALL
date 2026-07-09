import React, { useState } from 'react';
import { useExpenses } from '../context/ExpenseContext.jsx';
import BudgetCard from '../components/BudgetCard.jsx';
import { getCategoryStats } from '../utils/calculations.js';
import { formatCurrency } from '../utils/formatCurrency.js';
import { Target, ShieldCheck, AlertOctagon, HelpCircle } from 'lucide-react';

export default function Budget() {
  const { budget, transactions, categories, currency } = useExpenses();
  const catStats = getCategoryStats(transactions, categories);

  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold font-sans tracking-tight text-gray-950 dark:text-white">
          Budget Planner
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Establish monthly budget benchmarks and monitor category-specific distribution thresholds.
        </p>
      </div>

      {/* Main Budget Card Tracker */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        <div className="lg:col-span-1">
          <BudgetCard />
        </div>

        {/* Category Budget Share Allocation Breakdown */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800 transition-all space-y-5">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400 p-2.5 rounded-xl">
              <Target className="h-5 w-5" />
            </div>
            <h2 className="font-semibold text-gray-800 dark:text-gray-200">
              Spending Share by Category
            </h2>
          </div>

          <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
            See which categories are consuming your budget. Keeping individual shares below 15% is a healthy personal finance guideline for discretionary categories.
          </p>

          <div className="space-y-4 pt-2">
            {catStats.length > 0 ? (
              catStats.map((stat) => {
                const categoryShareOfBudget = budget > 0 ? (stat.value / budget) * 100 : 0;
                return (
                  <div key={stat.name} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-semibold text-gray-700 dark:text-gray-300">
                      <div className="flex items-center gap-2">
                        <span
                          className="w-2.5 h-2.5 rounded-full"
                          style={{ backgroundColor: stat.color }}
                        />
                        <span>{stat.name}</span>
                      </div>
                      <div className="font-mono space-x-1.5">
                        <span>{formatCurrency(stat.value, currency)}</span>
                        <span className="text-gray-400 font-medium">({categoryShareOfBudget.toFixed(1)}%)</span>
                      </div>
                    </div>
                    
                    <div className="w-full bg-gray-50 dark:bg-gray-800 h-2.5 rounded-full overflow-hidden border border-gray-100/40 dark:border-gray-800/40">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          backgroundColor: stat.color,
                          width: `${Math.min(categoryShareOfBudget, 100)}%`
                        }}
                      />
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="text-center py-6 text-sm text-gray-500 dark:text-gray-400">
                No expense categories logged for budget tracking.
              </div>
            )}
          </div>
        </div>

      </div>

      {/* Advisory Guidelines */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-indigo-50/40 dark:bg-indigo-950/10 border border-indigo-100/30 dark:border-indigo-950/30 rounded-2xl p-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-indigo-700 dark:text-indigo-400 font-semibold text-sm">
            <ShieldCheck className="h-5 w-5" />
            <span>The 50/30/20 Budgeting Rule</span>
          </div>
          <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
            A popular planning framework: Allocate 50% of your net income to Needs (Bills, Rent, Food), 
            30% to Wants (Entertainment, Shopping, Travel), and 20% directly to Savings and investments.
          </p>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400 font-semibold text-sm">
            <AlertOctagon className="h-5 w-5" />
            <span>Building an Emergency Cushion</span>
          </div>
          <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
            Aim to accumulate 3 to 6 months worth of essential living expenses in a dedicated savings category. 
            This provides insulation against sudden changes in income or unexpected utility bills.
          </p>
        </div>
      </div>

    </div>
  );
}
