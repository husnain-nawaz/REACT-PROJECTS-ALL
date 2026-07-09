export const calculateTotals = (transactions) => {
  let income = 0;
  let expenses = 0;

  transactions.forEach((tx) => {
    const amount = parseFloat(tx.amount) || 0;
    if (tx.type === 'income') {
      income += amount;
    } else if (tx.type === 'expense') {
      expenses += amount;
    }
  });

  const balance = income - expenses;
  const savings = balance; // Or savings can be defined as balance, or savings can be calculated specifically. Let's do savings = income - expenses.

  return {
    balance,
    income,
    expenses,
    savings
  };
};

export const getHighestTransaction = (transactions, type) => {
  const filtered = transactions.filter(tx => tx.type === type);
  if (filtered.length === 0) return { amount: 0, title: 'N/A' };
  
  return filtered.reduce((highest, tx) => {
    return (parseFloat(tx.amount) > parseFloat(highest.amount)) ? tx : highest;
  }, filtered[0]);
};

export const getAverageMonthlySpending = (transactions) => {
  const expenses = transactions.filter(tx => tx.type === 'expense');
  if (expenses.length === 0) return 0;

  // Group expenses by month-year
  const months = {};
  expenses.forEach(tx => {
    const date = new Date(tx.date);
    const monthKey = `${date.getFullYear()}-${date.getMonth()}`;
    months[monthKey] = (months[monthKey] || 0) + parseFloat(tx.amount);
  });

  const numMonths = Object.keys(months).length || 1;
  const totalExpenseSum = expenses.reduce((sum, tx) => sum + parseFloat(tx.amount), 0);
  
  return totalExpenseSum / numMonths;
};

export const getCategoryStats = (transactions, categories) => {
  const stats = {};
  
  // Initialize with all categories
  categories.forEach(cat => {
    stats[cat.name] = {
      name: cat.name,
      value: 0,
      color: cat.color || '#9ca3af'
    };
  });

  // Calculate expense amounts by category
  transactions
    .filter(tx => tx.type === 'expense')
    .forEach(tx => {
      const categoryName = tx.category;
      if (!stats[categoryName]) {
        // Handle categories that might not exist in the current list
        stats[categoryName] = { name: categoryName, value: 0, color: '#9ca3af' };
      }
      stats[categoryName].value += parseFloat(tx.amount) || 0;
    });

  return Object.values(stats).filter(stat => stat.value > 0);
};
