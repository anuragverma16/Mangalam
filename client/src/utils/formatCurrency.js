export const formatCurrency = (amount, currency = 'INR', symbol = '₹') => {
  return `${symbol} ${amount.toLocaleString('en-IN', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })}`;
};

export const formatPrice = (amount) => {
  return formatCurrency(amount, 'INR', '₹');
};
