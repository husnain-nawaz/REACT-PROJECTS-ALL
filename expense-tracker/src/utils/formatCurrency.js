import { CURRENCIES } from './constants.js';

export const formatCurrency = (amount, currencyCode = 'USD') => {
  const currency = CURRENCIES.find(c => c.code === currencyCode) || CURRENCIES[0];
  const value = Number(amount || 0).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
  return `${currency.symbol}${value}`;
};
