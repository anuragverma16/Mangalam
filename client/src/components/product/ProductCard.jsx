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
    <article
      className="product-card group flex h-full flex-col overflow-hidden rounded-2xl border border-[#eee9dd] bg-white shadow-[0_8px_24px_rgba(27,52,36,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-[#d8c99e] hover:shadow-[0_18px_38px_rgba(27,52,36,0.12)]"
    >
      <div
        className="product-card-image relative aspect-[4/5] overflow-hidden bg-[#f7f5ef]"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <Link
          to={`/product/${product.slug}`}
          className="block h-full w-full"
          aria-label={`View ${product.name}`}
        >
          <SafeImage
            src={product.images[0]}
            alt={product.name}
            className="product-image h-full w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.035]"
            loading="lazy"
          />
        </Link>

        {product.images[1] && (
          <div className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
            <SafeImage
              src={product.images[1]}
              alt={`${product.name} detail`}
              className="product-image h-full w-full object-contain"
              loading="lazy"
            />
          </div>
        )}

        <div className="absolute bottom-3 left-3 z-10 flex flex-col items-start gap-2 sm:bottom-4 sm:left-4">
          {product.isNewArrival && (
            <span className="rounded-full bg-[#f3e9c9] px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.08em] text-[#735b1e] shadow-sm sm:text-[10px]">
              New arrival
            </span>
          )}
          {discount > 0 && (
            <span className="rounded-full bg-[#9c3d2c] px-3 py-1.5 text-[9px] font-bold tracking-wide text-white shadow-sm sm:text-[10px]">
              {discount}% OFF
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => onQuickView?.(product)}
          className="absolute right-3 top-3 z-10 inline-flex h-10 items-center justify-center gap-2 rounded-full border border-white/80 bg-white/95 px-3 text-[#064e3b] shadow-md transition-all duration-300 hover:bg-[#064e3b] hover:text-white md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100"
          title="Quick View"
          aria-label={`Quick view ${product.name}`}
        >
          <Eye size={17} />
          <span className="hidden text-xs font-semibold sm:inline">Quick view</span>
        </button>
      </div>

      <Link
        to={`/product/${product.slug}`}
        className="flex flex-1 flex-col p-4 sm:p-5"
      >
        <p className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#778078]">
            {product.brand}
        </p>
        <h3 className="mb-3 flex-grow font-body text-sm font-medium leading-5 text-[#29332c] line-clamp-2 sm:text-base">
            {product.name}
        </h3>
        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
            <span className="text-lg font-bold tracking-tight text-[#064e3b] sm:text-xl">
              {formatPrice(product.sellingPrice)}
            </span>
            {product.originalPrice > product.sellingPrice && (
              <span className="text-sm text-[#7b8180] line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
        </div>
      </Link>
    </article>
  );
};
