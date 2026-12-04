export const calculateDiscount = (originalPrice, sellingPrice) => {
  if (originalPrice <= 0) return 0;
  const discount = originalPrice - sellingPrice;
  const percentage = Math.round((discount / originalPrice) * 100);
  return percentage;
};

export const calculateDiscountAmount = (originalPrice, sellingPrice) => {
  return originalPrice - sellingPrice;
};

export const getSavingsText = (originalPrice, sellingPrice) => {
  const discount = calculateDiscount(originalPrice, sellingPrice);
  if (discount <= 0) return '';
  return `Save ${discount}%`;
};
