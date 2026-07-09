import React, { useState } from 'react';
import { useExpenses } from '../context/ExpenseContext.jsx';
import { Plus, Trash2, Tag, AlertCircle } from 'lucide-react';

export default function CategoryManager() {
  const { categories, addCategory, deleteCategory } = useExpenses();
  const [newCatName, setNewCatName] = useState('');
  const [newCatColor, setNewCatColor] = useState('#6366f1');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!newCatName.trim()) {
      setError('Category name cannot be empty.');
      return;
    }

    const res = addCategory(newCatName.trim(), newCatColor, 'Tag');
    if (res && !res.success) {
      setError(res.error);
    } else {
      setSuccess(`Category "${newCatName.trim()}" added successfully!`);
      setNewCatName('');
      setNewCatColor('#6366f1');
    }
  };

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800 transition-all space-y-6">
      
      {/* Title */}
      <div className="flex items-center gap-2">
        <div className="bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400 p-2.5 rounded-xl">
          <Tag className="h-5 w-5" />
        </div>
        <h2 className="font-semibold text-gray-800 dark:text-gray-200">
          Manage Categories
        </h2>
      </div>

      {/* Add Category Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <p className="text-xs text-rose-500 font-medium bg-rose-50 dark:bg-rose-950/20 p-2.5 rounded-lg border border-rose-100/30">
            {error}
          </p>
        )}
        {success && (
          <p className="text-xs text-emerald-500 font-medium bg-emerald-50 dark:bg-emerald-950/20 p-2.5 rounded-lg border border-emerald-100/30">
            {success}
          </p>
        )}

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <label className="block text-xs font-semibold text-gray-400 dark:text-gray-500 mb-1">
              CATEGORY NAME
            </label>
            <input
              type="text"
              value={newCatName}
              onChange={(e) => setNewCatName(e.target.value)}
              id="new-category-name-input"
              placeholder="e.g. Subscriptions"
              className="w-full px-3 py-2 text-sm rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50 text-gray-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white dark:focus:bg-gray-800 transition-all"
            />
          </div>

          <div className="sm:w-32">
            <label className="block text-xs font-semibold text-gray-400 dark:text-gray-500 mb-1">
              THEME COLOR
            </label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={newCatColor}
                onChange={(e) => setNewCatColor(e.target.value)}
                id="new-category-color-input"
                className="w-10 h-9 p-0.5 border-none outline-none bg-transparent rounded-lg cursor-pointer"
              />
              <span className="text-xs font-mono font-semibold text-gray-500">
                {newCatColor.toUpperCase()}
              </span>
            </div>
          </div>

          <div className="sm:self-end">
            <button
              type="submit"
              id="add-category-btn"
              className="w-full py-2 px-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-bold shadow-sm transition-all flex items-center justify-center gap-1.5"
            >
              <Plus className="h-4 w-4" />
              <span>Add</span>
            </button>
          </div>
        </div>
      </form>

      {/* Category List */}
      <div className="border-t border-gray-100 dark:border-gray-800 pt-5">
        <h3 className="text-xs font-bold text-gray-400 dark:text-gray-500 mb-3.5 uppercase tracking-wider">
          Active Categories
        </h3>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-850 border border-gray-100 dark:border-gray-800/60"
            >
              <div className="flex items-center gap-2 truncate">
                <span
                  className="w-3 h-3 rounded-full flex-shrink-0"
                  style={{ backgroundColor: cat.color }}
                />
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300 truncate">
                  {cat.name}
                </span>
              </div>

              {cat.isCustom && (
                <button
                  type="button"
                  onClick={() => deleteCategory(cat.id)}
                  id={`delete-cat-${cat.id}`}
                  className="p-1 text-gray-400 hover:text-rose-600 dark:hover:text-rose-400 rounded-lg hover:bg-white dark:hover:bg-gray-800 transition-colors"
                  title="Delete Category"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
