import React from 'react';
import { useExpenses } from '../context/ExpenseContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
import { CURRENCIES } from '../utils/constants.js';
import CategoryManager from '../components/CategoryManager.jsx';
import { Settings as SettingsIcon, Sun, Moon, Coins, RotateCcw } from 'lucide-react';

export default function Settings() {
  const { theme, toggleTheme, setTheme } = useTheme();
  const { currency, setCurrency } = useExpenses();

  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold font-sans tracking-tight text-gray-950 dark:text-white">
          System Settings
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Personalize currency representation, color themes, and custom categories.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left column: Theme & Currency Settings (1/3 Width) */}
        <div className="lg:col-span-1 space-y-6">
          
          {/* Active Theme Selector */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800 space-y-4">
            <h2 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider flex items-center gap-2">
              <Sun className="h-4.5 w-4.5" />
              <span>Color Theme</span>
            </h2>
            
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setTheme('light')}
                id="settings-theme-light-btn"
                className={`flex flex-col items-center justify-center gap-2.5 p-4 rounded-xl border font-semibold text-xs transition-all ${
                  theme === 'light'
                    ? 'border-indigo-500 bg-indigo-50/20 text-indigo-600 dark:text-indigo-400'
                    : 'border-gray-150 dark:border-gray-800 text-gray-500 dark:text-gray-400 hover:bg-gray-50'
                }`}
              >
                <Sun className="h-5 w-5 text-amber-500" />
                <span>Light Mode</span>
              </button>

              <button
                onClick={() => setTheme('dark')}
                id="settings-theme-dark-btn"
                className={`flex flex-col items-center justify-center gap-2.5 p-4 rounded-xl border font-semibold text-xs transition-all ${
                  theme === 'dark'
                    ? 'border-indigo-500 bg-indigo-950/20 text-indigo-400'
                    : 'border-gray-150 dark:border-gray-800 text-gray-500 dark:text-gray-400 hover:bg-gray-50'
                }`}
              >
                <Moon className="h-5 w-5 text-indigo-400" />
                <span>Dark Mode</span>
              </button>
            </div>
          </div>

          {/* Currency Selection */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800 space-y-4">
            <h2 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider flex items-center gap-2">
              <Coins className="h-4.5 w-4.5" />
              <span>Active Currency</span>
            </h2>

            <div className="flex flex-col gap-2">
              {CURRENCIES.map((curr) => (
                <button
                  key={curr.code}
                  onClick={() => setCurrency(curr.code)}
                  id={`settings-currency-${curr.code}-btn`}
                  className={`flex items-center justify-between p-3 rounded-xl border text-sm font-semibold transition-all ${
                    currency === curr.code
                      ? 'border-indigo-500 bg-indigo-50/20 text-indigo-600 dark:text-indigo-400'
                      : 'border-gray-150 dark:border-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs bg-gray-100 dark:bg-gray-800 text-gray-500 rounded px-1.5 py-0.5">
                      {curr.code}
                    </span>
                    <span>{curr.name}</span>
                  </div>
                  <span className="font-mono font-bold text-base">{curr.symbol}</span>
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Right column: Category Management (2/3 Width) */}
        <div className="lg:col-span-2">
          <CategoryManager />
        </div>

      </div>

    </div>
  );
}
