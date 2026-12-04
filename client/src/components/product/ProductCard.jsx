import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye } from 'lucide-react';
import { calculateDiscount } from '../../utils/calculateDiscount';
import { formatPrice } from '../../utils/formatCurrency';
import { SafeImage } from '../common/SafeImage';

export const ProductCard = ({ product, onQuickView }) => {
  const [isHovered, setIsHovered] = useState(false);
  const discount = calculateDiscount(product.originalPrice, product.sellingPrice);

  return (
    <Link to={`/product/${product.slug}`}>
      <div
        className="product-card card h-full flex flex-col overflow-hidden"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Image Container */}
          <div className="product-card-image relative overflow-hidden bg-bg-secondary group">
          <SafeImage
            src={product.images[0]}
            alt={product.name}
            className="product-image transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />

          {isHovered && product.images[1] && (
            <SafeImage
              src={product.images[1]}
              alt={`${product.name} detail`}
              className="absolute inset-0 product-image"
            />
          )}

          {/* Badges */}
          <div className="absolute bottom-2 left-2 flex flex-col gap-1.5 md:bottom-4 md:left-4 md:gap-2">
            {product.isNewArrival && (
              <span className="badge badge-new text-[8px] md:text-[10px] uppercase tracking-wide px-2 py-1 md:px-3 md:py-1">New arrival</span>
            )}
            {discount > 0 && (
              <span className="badge badge-sale text-[9px] md:text-[10px] tracking-wide px-2 py-1 md:px-3 md:py-1">{discount}% OFF</span>
            )}
          </div>


          {/* Hover Actions */}
          <div className="absolute inset-0 flex items-center justify-center gap-3 bg-black/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <button
              onClick={(e) => {
                e.preventDefault();
                onQuickView?.(product);
              }}
              className="btn btn-primary btn-sm flex-center gap-2 rounded-full shadow-lg"
              title="Quick View"
            >
              <Eye size={16} />
              <span className="text-xs">Quick View</span>
            </button>
          </div>
        </div>

        {/* Product Info */}
        <div className="flex flex-1 flex-col p-3.5 md:p-4">
          {/* Brand */}
          <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-text-secondary">
            {product.brand}
          </p>

          {/* Title */}
          <h3 className="mb-2 flex-grow font-body text-sm font-medium leading-5 text-text-primary line-clamp-2">
            {product.name}
          </h3>

          {/* Price Section */}
          <div className="flex items-baseline gap-2">
            <span className="text-base font-bold text-primary md:text-lg">
              {formatPrice(product.sellingPrice)}
            </span>
            {product.originalPrice > product.sellingPrice && (
              <span className="text-xs text-text-secondary line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

        </div>
      </div>
    </Link>
  );
};
