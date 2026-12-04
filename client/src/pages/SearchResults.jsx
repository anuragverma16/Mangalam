import { useState, useMemo } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { ProductGrid } from '../components/product/ProductGrid';
import { Button } from '../components/common/Button';
import { Input } from '../components/common/Input';
import { useProducts } from '../context/ProductsContext';

export const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { products } = useProducts();
  const query = searchParams.get('q') || '';
  const [localQuery, setLocalQuery] = useState(query);

  const searchResults = useMemo(() => {
    if (!query.trim()) return [];
    const lowerQuery = query.toLowerCase();
    return products.filter(p =>
      p.name.toLowerCase().includes(lowerQuery) ||
      p.description.toLowerCase().includes(lowerQuery) ||
      p.category.toLowerCase().includes(lowerQuery) ||
      p.brand.toLowerCase().includes(lowerQuery)
    );
  }, [query, products]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (localQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(localQuery)}`);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <form onSubmit={handleSearch} className="mb-8">
        <div className="flex gap-2">
          <Input
            type="text"
            placeholder="Search products..."
            value={localQuery}
            onChange={(e) => setLocalQuery(e.target.value)}
            className="flex-1"
          />
          <Button type="submit">Search</Button>
        </div>
      </form>

      {!query ? (
        <div className="text-center py-12">
          <p className="text-dark-100 mb-4">Enter a search term to find products</p>
          <Button onClick={() => navigate('/')}>Back to Home</Button>
        </div>
      ) : (
        <>
          <h1 className="text-3xl font-bold mb-2">Search Results</h1>
          <p className="text-dark-100 mb-6">
            Found {searchResults.length} product(s) for "{query}"
          </p>

          {searchResults.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-dark-100 mb-4">No products found matching your search</p>
              <Button onClick={() => navigate('/')}>Continue Shopping</Button>
            </div>
          ) : (
            <ProductGrid products={searchResults} columns={4} />
          )}
        </>
      )}
    </div>
  );
};
