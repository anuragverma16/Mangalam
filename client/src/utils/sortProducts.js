export const sortByRecommended = (products) => {
  return [...products].sort((a, b) => {
    const aScore = (a.isFeatured ? 100 : 0) + (a.isBestSeller ? 50 : 0) + (a.isNewArrival ? 25 : 0);
    const bScore = (b.isFeatured ? 100 : 0) + (b.isBestSeller ? 50 : 0) + (b.isNewArrival ? 25 : 0);
    return bScore - aScore;
  });
};

export const sortByNewArrivals = (products) => {
  return [...products].sort((a, b) => {
    return (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0);
  });
};

export const sortByPriceLowToHigh = (products) => {
  return [...products].sort((a, b) => a.sellingPrice - b.sellingPrice);
};

export const sortByPriceHighToLow = (products) => {
  return [...products].sort((a, b) => b.sellingPrice - a.sellingPrice);
};

export const sortByPopularity = (products) => {
  return [...products].sort((a, b) => {
    const aSales = (a.isBestSeller ? 100 : 0);
    const bSales = (b.isBestSeller ? 100 : 0);
    return bSales - aSales;
  });
};

export const sortByHighestDiscount = (products) => {
  return [...products].sort((a, b) => {
    const aDiscount = ((a.originalPrice - a.sellingPrice) / a.originalPrice) * 100;
    const bDiscount = ((b.originalPrice - b.sellingPrice) / b.originalPrice) * 100;
    return bDiscount - aDiscount;
  });
};

export const applySorting = (products, sortBy) => {
  switch (sortBy) {
    case 'new-arrivals':
      return sortByNewArrivals(products);
    case 'price-low-high':
      return sortByPriceLowToHigh(products);
    case 'price-high-low':
      return sortByPriceHighToLow(products);
    case 'popularity':
      return sortByPopularity(products);
    case 'highest-discount':
      return sortByHighestDiscount(products);
    case 'recommended':
    default:
      return sortByRecommended(products);
  }
};
