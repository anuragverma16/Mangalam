export const getProductsByCategory = (category, subcategory = null, products = []) => {
  let filtered = products.filter((product) => product.category === category);
  if (subcategory) {
    filtered = filtered.filter((product) => product.subcategory === subcategory);
  }
  return filtered;
};

export const getProductBySlug = (slug, products = []) =>
  products.find((product) => product.slug === slug);

export const getFeaturedProducts = (products = []) =>
  products.filter((product) => product.isFeatured).slice(0, 8);

export const getNewArrivals = (products = []) =>
  products.filter((product) => product.category === 'new-arrivals' || product.isNewArrival).slice(0, 8);

export const getBestSellers = (products = []) =>
  products.filter((product) => product.isBestSeller).slice(0, 8);

export const getProductsOnSale = (products = []) =>
  products.filter((product) => product.originalPrice > product.sellingPrice).slice(0, 8);
