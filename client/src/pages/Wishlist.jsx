import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { X, Heart, ShoppingBag } from 'lucide-react';
import { useWishlist } from '../hooks/useWishlist';
import { useCart } from '../hooks/useCart';
import { Button } from '../components/common/Button';
import { EmptyState } from '../components/common/EmptyState';
import { formatPrice } from '../utils/formatCurrency';
import { calculateDiscount } from '../utils/calculateDiscount';
import { SafeImage } from '../components/common/SafeImage';

export const Wishlist = () => {
  const navigate = useNavigate();
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const [sizeColor, setSizeColor] = useState({});

  if (wishlistItems.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <EmptyState
          icon={Heart}
          title="Your Wishlist is Empty"
          description="Save your favorite items to your wishlist!"
          actionLabel="Start Shopping"
          onAction={() => navigate('/')}
        />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">My Wishlist ({wishlistItems.length})</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {wishlistItems.map(item => (
          <div key={item.id} className="border rounded overflow-hidden hover:shadow-lg transition-shadow">
            <Link to={`/product/${item.slug}`}>
              <div className="bg-light-100 aspect-square overflow-hidden">
                <SafeImage
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover bg-white hover:scale-105 transition-transform duration-300"
                />
              </div>
            </Link>

            <div className="p-4">
              <Link to={`/product/${item.slug}`} className="font-semibold hover:text-primary-500 line-clamp-2">
                {item.name}
              </Link>

              <div className="flex items-center gap-2 my-2">
                <span className="font-bold text-primary-500">{formatPrice(item.sellingPrice)}</span>
                {item.originalPrice > item.sellingPrice && (
                  <>
                    <span className="text-sm line-through text-dark-100">
                      {formatPrice(item.originalPrice)}
                    </span>
                    <span className="text-xs bg-status-error text-white px-2 py-1 rounded">
                      {calculateDiscount(item.originalPrice, item.sellingPrice)}%
                    </span>
                  </>
                )}
              </div>

              <div className="flex gap-2 mt-4">
                <button
                  onClick={() => removeFromWishlist(item.id)}
                  className="flex-1 border border-gray-300 py-2 rounded hover:bg-red-50 text-status-error transition-colors"
                >
                  <X size={18} className="mx-auto" />
                </button>
                <Link to={`/product/${item.slug}`} className="flex-1">
                  <Button variant="primary" size="sm" className="w-full flex items-center justify-center gap-1">
                    <ShoppingBag size={16} />
                    <span>Add</span>
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
