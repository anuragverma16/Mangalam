import { useParams, useNavigate } from 'react-router-dom';
import { getProductBySlug } from '../data/catalog';
import { Button } from '../components/common/Button';
import { Breadcrumb } from '../components/common/Breadcrumb';
import { calculateDiscount } from '../utils/calculateDiscount';
import { formatPrice } from '../utils/formatCurrency';
import { SafeImage } from '../components/common/SafeImage';
import { useProducts } from '../context/ProductsContext';

export const ProductDetails = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { products } = useProducts();
  const product = getProductBySlug(slug, products);
  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12 text-center">
        <h1 className="text-2xl font-bold mb-4">Product Not Found</h1>
        <Button onClick={() => navigate('/')}>Back to Home</Button>
      </div>
    );
  }

  const discount = calculateDiscount(product.originalPrice, product.sellingPrice);
  return (
    <div className="bg-white">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <Breadcrumb items={[
          { label: product.category, path: `/${product.category}` },
          { label: product.name }
        ]} />
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Product Images */}
          <div className="flex flex-col gap-4">
            <div className="bg-light-100 aspect-[3/4] rounded overflow-hidden flex items-center justify-center">
              <SafeImage
                src={product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover bg-white"
              />
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col gap-6">
            {/* Header */}
            <div>
              <p className="text-dark-100 text-sm mb-2">{product.brand}</p>
              <h1 className="text-3xl font-bold text-dark-50 mb-4">{product.name}</h1>

              {/* Price */}
              <div className="flex items-center gap-4 mb-4">
                <span className="text-3xl font-bold text-primary-500">
                  {formatPrice(product.sellingPrice)}
                </span>
                {product.originalPrice > product.sellingPrice && (
                  <>
                    <span className="text-xl line-through text-dark-100">
                      {formatPrice(product.originalPrice)}
                    </span>
                    <span className="bg-status-error text-white px-3 py-1 rounded text-sm font-bold">
                      {discount}% OFF
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Product Details */}
            <div className="border-t pt-6">
              <div className="space-y-3">
                <div>
                  <p className="font-semibold text-dark-50 mb-1">Fabric:</p>
                  <p className="text-dark-100">{product.fabric}</p>
                </div>
                <div>
                  <p className="font-semibold text-dark-50 mb-1">Description:</p>
                  <p className="text-dark-100">{product.description}</p>
                </div>
                <div>
                  <p className="font-semibold text-dark-50 mb-1">Wash Care:</p>
                  <p className="text-dark-100">{product.washCare}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
