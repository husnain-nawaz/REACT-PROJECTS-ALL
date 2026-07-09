import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js';
import { useExpenses } from '../context/ExpenseContext.jsx';
import { getCategoryStats } from '../utils/calculations.js';

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

export default function CategoryPieChart() {
  const { transactions, categories } = useExpenses();
  const stats = getCategoryStats(transactions, categories);

  const data = {
    labels: stats.map(s => s.name),
    datasets: [
      {
        data: stats.map(s => s.value),
        backgroundColor: stats.map(s => s.color),
        borderWidth: 2,
        borderColor: 'rgba(255, 255, 255, 0.1)',
        hoverOffset: 6,
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'right',
        labels: {
          boxWidth: 12,
          padding: 15,
          font: {
            size: 11,
            family: 'Inter, sans-serif',
            weight: '500'
          }
        }
      },
      tooltip: {
        callbacks: {
          label: (context) => ` Spent: ${context.parsed.toFixed(2)}`
        }
      }
    }
  };

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-800 transition-all flex flex-col h-full justify-between">
      <div>
        <h3 className="text-sm font-bold text-gray-500 dark:text-gray-400 mb-4 uppercase tracking-wider">
          Expenses by Category
        </h3>
      </div>
      <div className="h-64 relative flex items-center justify-center">
        {stats.length > 0 ? (
          <Doughnut data={data} options={options} />
        ) : (
          <p className="text-sm text-gray-400 dark:text-gray-500 font-medium">
            No expenses recorded yet.
          </p>
        )}
      </div>
    </div>
  );
}
