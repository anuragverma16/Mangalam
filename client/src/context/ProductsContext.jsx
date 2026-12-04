import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { apiRequest } from '../services/api';

const ProductsContext = createContext(null);

export const ProductsProvider = ({ children }) => {
  const [databaseProducts, setDatabaseProducts] = useState([]);
  const [loadError, setLoadError] = useState('');

  const refreshProducts = useCallback(async () => {
    try {
      const result = await apiRequest('/products');
      setDatabaseProducts(result.products);
      setLoadError('');
    } catch (error) {
      setLoadError(error.message);
      console.error('Unable to load products from the catalog API:', error);
    }
  }, []);

  useEffect(() => {
    refreshProducts();
  }, [refreshProducts]);

  const allProducts = useMemo(() => {
    return databaseProducts.filter((product) => ['women', 'new-arrivals'].includes(product.category));
  }, [databaseProducts]);

  return (
    <ProductsContext.Provider value={{ products: allProducts, loadError, refreshProducts }}>
      {children}
    </ProductsContext.Provider>
  );
};

export const useProducts = () => {
  const context = useContext(ProductsContext);
  if (!context) {
    throw new Error('useProducts must be used within a ProductsProvider.');
  }
  return context;
};
