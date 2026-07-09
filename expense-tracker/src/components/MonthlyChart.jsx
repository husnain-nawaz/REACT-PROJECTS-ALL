import React from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { useExpenses } from '../context/ExpenseContext.jsx';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function MonthlyChart() {
  const { transactions } = useExpenses();

  // Get last 6 months (inclusive of current)
  const last6Months = Array.from({ length: 6 }).map((_, i) => {
    const d = new Date();
    d.setMonth(d.getMonth() - i);
    return {
      monthNum: d.getMonth(),
      year: d.getFullYear(),
      label: d.toLocaleString('default', { month: 'short', year: '2-digit' })
    };
  }).reverse();

  // Calculate expenses for each of these 6 months
  const monthlyExpenses = last6Months.map(({ monthNum, year }) => {
    return transactions
      .filter((tx) => {
        const txDate = new Date(tx.date);
        return (
          tx.type === 'expense' &&
          txDate.getMonth() === monthNum &&
          txDate.getFullYear() === year
        );
      })
      .reduce((sum, tx) => sum + parseFloat(tx.amount || 0), 0);
  });

  const data = {
    labels: last6Months.map(m => m.label),
    datasets: [
      {
        label: 'Expenses',
        data: monthlyExpenses,
        backgroundColor: 'rgba(99, 102, 241, 0.85)', // Indigo
        borderRadius: 8,
        borderWidth: 0,
        hoverBackgroundColor: 'rgba(79, 70, 229, 1)',
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        callbacks: {
          label: (context) => `Spent: ${context.parsed.y.toFixed(2)}`
        }
      }
    },
    scales: {
      x: {
        grid: {
          display: false
        },
        ticks: {
          font: {
            size: 11,
            family: 'JetBrains Mono, monospace'
          }
        }
      },
      y: {
        grid: {
          color: 'rgba(156, 163, 175, 0.1)'
        },
        ticks: {
          font: {
            size: 11,
            family: 'JetBrains Mono, monospace'
          }
        }
      }
    }
  };

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-800 transition-all">
      <h3 className="text-sm font-bold text-gray-500 dark:text-gray-400 mb-4 uppercase tracking-wider">
        Monthly Expenses
      </h3>
      <div className="h-64 relative">
        <Bar data={data} options={options} />
      </div>
    </div>
  );
}
