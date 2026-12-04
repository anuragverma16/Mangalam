import { useMemo, useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import { getProductsByCategory } from '../data/catalog';
import { ProductGrid } from '../components/product/ProductGrid';
import { applySorting } from '../utils/sortProducts';
import { useProducts } from '../context/ProductsContext';
import { NotFound } from './NotFound';

export const CategoryProducts = () => {
  const { category, subcategory } = useParams();
  const location = useLocation();
  const { products } = useProducts();
  const routeCategory = category || location.pathname.split('/')[1];
  const [sortBy, setSortBy] = useState('recommended');

  let allProducts = [];
  let pageTitle = '';

  if (location.pathname === '/new-arrivals') {
    pageTitle = 'New Arrivals';
    allProducts = getProductsByCategory('new-arrivals', null, products);
    const markedWomenArrivals = products.filter(
      (product) => product.category === 'women' && product.isNewArrival
    );
    allProducts = [...allProducts, ...markedWomenArrivals];
  } else if (location.pathname === '/offers') {
    pageTitle = 'Special Offers';
    allProducts = products.filter((product) => product.originalPrice > product.sellingPrice);
  } else if (['women', 'new-arrivals'].includes(routeCategory)) {
    allProducts = getProductsByCategory(routeCategory, subcategory, products);
    pageTitle = subcategory ? subcategory.replaceAll('-', ' ') : routeCategory;
  } else {
    return <NotFound />;
  }

  const sortedProducts = useMemo(
    () => applySorting(allProducts, sortBy),
    [allProducts, sortBy]
  );

  return (
    <div className="catalog-page bg-white">
      <div className="w-full px-4 py-8 sm:px-6 md:py-11 lg:px-8 2xl:px-12">
        <div className="catalog-heading mb-7 md:mb-9">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-primary/70">
            The Mangalam edit
          </p>
          <h1 className="mb-2 font-display text-3xl font-semibold capitalize text-text-primary md:text-4xl">
            {pageTitle}
          </h1>
          <p className="text-sm text-text-secondary">
            {sortedProducts.length} thoughtfully picked {sortedProducts.length === 1 ? 'style' : 'styles'}
          </p>
        </div>

        <div className="min-w-0">
          <div className="mb-6 flex justify-end">
            <select
              aria-label="Sort products"
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
              className="catalog-sort rounded-full border border-[#e8e4db] bg-white px-4 py-2.5 text-sm text-text-primary outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/5"
            >
              <option value="recommended">Recommended</option>
              <option value="new-arrivals">New Arrivals</option>
              <option value="price-low-high">Price: Low to High</option>
              <option value="price-high-low">Price: High to Low</option>
              <option value="popularity">Popularity</option>
              <option value="highest-discount">Highest Discount</option>
            </select>
          </div>

          <ProductGrid products={sortedProducts} columns={5} />
        </div>
      </div>
    </div>
  );
};
