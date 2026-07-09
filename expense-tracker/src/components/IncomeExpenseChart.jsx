import React from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { useExpenses } from '../context/ExpenseContext.jsx';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function IncomeExpenseChart() {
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

  // Calculate monthly aggregates
  const monthlyData = last6Months.map(({ monthNum, year }) => {
    let monthIncome = 0;
    let monthExpense = 0;

    transactions.forEach((tx) => {
      const txDate = new Date(tx.date);
      if (txDate.getMonth() === monthNum && txDate.getFullYear() === year) {
        if (tx.type === 'income') {
          monthIncome += parseFloat(tx.amount || 0);
        } else if (tx.type === 'expense') {
          monthExpense += parseFloat(tx.amount || 0);
        }
      }
    });

    return { income: monthIncome, expense: monthExpense };
  });

  const data = {
    labels: last6Months.map(m => m.label),
    datasets: [
      {
        label: 'Income',
        data: monthlyData.map(d => d.income),
        borderColor: '#10b981', // Emerald
        backgroundColor: 'rgba(16, 185, 129, 0.05)',
        tension: 0.35,
        fill: true,
        pointBackgroundColor: '#10b981',
        pointHoverRadius: 6,
      },
      {
        label: 'Expenses',
        data: monthlyData.map(d => d.expense),
        borderColor: '#f43f5e', // Rose
        backgroundColor: 'rgba(244, 63, 94, 0.05)',
        tension: 0.35,
        fill: true,
        pointBackgroundColor: '#f43f5e',
        pointHoverRadius: 6,
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          font: {
            size: 11,
            weight: '600',
            family: 'Inter, sans-serif'
          }
        }
      },
      tooltip: {
        mode: 'index',
        intersect: false,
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
        Income vs Expenses
      </h3>
      <div className="h-64 relative">
        <Line data={data} options={options} />
      </div>
    </div>
  );
}
