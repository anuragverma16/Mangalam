export const filterByPrice = (products, minPrice, maxPrice) => {
  return products.filter(p => p.sellingPrice >= minPrice && p.sellingPrice <= maxPrice);
};

export const filterBySize = (products, sizes) => {
  if (sizes.length === 0) return products;
  return products.filter(p => sizes.some(s => p.sizes.includes(s)));
};

export const filterByColor = (products, colors) => {
  if (colors.length === 0) return products;
  return products.filter(p => colors.some(c => p.colors.includes(c)));
};

export const filterByFabric = (products, fabrics) => {
  if (fabrics.length === 0) return products;
  return products.filter(p => fabrics.some(f => p.fabric.includes(f)));
};

export const filterByDiscount = (products, minDiscount) => {
  if (!minDiscount) return products;
  return products.filter(p => {
    const discount = ((p.originalPrice - p.sellingPrice) / p.originalPrice) * 100;
    return discount >= minDiscount;
  });
};

export const filterByAvailability = (products, inStockOnly = false) => {
  if (!inStockOnly) return products;
  return products.filter(p => p.stock > 0);
};

export const applyFilters = (products, filters) => {
  let result = [...products];

  if (filters.price) {
    result = filterByPrice(result, filters.price.min, filters.price.max);
  }

  if (filters.sizes && filters.sizes.length > 0) {
    result = filterBySize(result, filters.sizes);
  }

  if (filters.colors && filters.colors.length > 0) {
    result = filterByColor(result, filters.colors);
  }

  if (filters.fabrics && filters.fabrics.length > 0) {
    result = filterByFabric(result, filters.fabrics);
  }

  if (filters.minDiscount) {
    result = filterByDiscount(result, filters.minDiscount);
  }

  if (filters.inStock) {
    result = filterByAvailability(result, filters.inStock);
  }

  return result;
};
