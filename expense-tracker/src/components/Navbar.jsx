import React from 'react';
import ThemeToggle from './ThemeToggle.jsx';
import { useExpenses } from '../context/ExpenseContext.jsx';
import { CURRENCIES } from '../utils/constants.js';
import { Wallet, Menu } from 'lucide-react';

export default function Navbar({ onMenuToggle }) {
  const { currency, setCurrency } = useExpenses();

  return (
    <header className="sticky top-0 z-40 w-full bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 transition-colors">
      <div className="px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Left Section */}
        <div className="flex items-center gap-3">
          <button
            onClick={onMenuToggle}
            id="mobile-menu-btn"
            className="md:hidden p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 focus:outline-none"
            aria-label="Toggle mobile menu"
          >
            <Menu className="h-6 w-6" />
          </button>
          
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 dark:bg-indigo-500 text-white p-2 rounded-xl">
              <Wallet className="h-5 w-5" />
            </div>
            <span className="font-sans font-bold text-lg text-gray-900 dark:text-white tracking-tight">
              Expense Tracker
            </span>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          
          {/* Currency Selector */}
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-mono text-gray-400 dark:text-gray-500 hidden sm:inline">
              CURRENCY:
            </span>
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              id="navbar-currency-select"
              className="bg-gray-50 dark:bg-gray-800 border-none outline-none rounded-lg px-2.5 py-1.5 text-sm font-semibold text-gray-700 dark:text-gray-300 focus:ring-2 focus:ring-indigo-500"
            >
              {CURRENCIES.map(curr => (
                <option key={curr.code} value={curr.code}>
                  {curr.code} ({curr.symbol})
                </option>
              ))}
            </select>
          </div>

          {/* Theme Toggle */}
          <ThemeToggle />
          
        </div>
        
      </div>
    </header>
  );
}
