import { ProductCard } from './ProductCard';

export const ProductGrid = ({ products = [], onQuickView, columns = 4 }) => {
  if (products.length === 0) {
    return (
      <div className="text-center py-12 text-dark-100">
        <p className="text-lg">No products found</p>
      </div>
    );
  }

  const gridCols = {
    1: 'grid-cols-1',
    2: 'grid-cols-2',
    3: 'grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
    5: 'grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5',
  };

  return (
    <div className={`product-grid grid ${gridCols[columns]} gap-3 md:gap-5`}>
      {products.map(product => (
        <ProductCard
          key={product.id}
          product={product}
          onQuickView={onQuickView}
        />
      ))}
    </div>
  );
};
