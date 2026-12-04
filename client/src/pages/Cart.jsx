import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { X, Minus, Plus } from 'lucide-react';
import { useCart } from '../hooks/useCart';
import { Button } from '../components/common/Button';
import { Input } from '../components/common/Input';
import { EmptyState } from '../components/common/EmptyState';
import { formatPrice } from '../utils/formatCurrency';
import { SafeImage } from '../components/common/SafeImage';

export const Cart = () => {
  const navigate = useNavigate();
  const { cartItems, removeFromCart, updateQuantity, getCartTotal } = useCart();
  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);

  const applyCoupon = () => {
    if (couponCode === 'SAVE10') {
      setDiscount(getCartTotal() * 0.1);
      setCouponCode('');
    } else if (couponCode === 'SAVE20') {
      setDiscount(getCartTotal() * 0.2);
      setCouponCode('');
    } else {
      setDiscount(0);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <EmptyState
          title="Your Cart is Empty"
          description="Explore our collections and add some items to your cart!"
          actionLabel="Continue Shopping"
          onAction={() => navigate('/')}
        />
      </div>
    );
  }

  const subtotal = getCartTotal();
  const shippingCharge = subtotal > 500 ? 0 : 50;
  const total = subtotal - discount + shippingCharge;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Shopping Bag</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <div className="space-y-4">
            {cartItems.map(item => (
              <div key={`${item.id}-${item.size}-${item.color}`} className="border rounded p-4 flex gap-4">
                <SafeImage
                  src={item.image}
                  alt={item.name}
                  className="w-24 h-24 object-cover bg-white rounded"
                />

                <div className="flex-1">
                  <Link to={`/product/${item.slug}`} className="font-semibold hover:text-primary-500">
                    {item.name}
                  </Link>
                  <p className="text-sm text-dark-100 mt-1">
                    Size: {item.size} | Color: {item.color}
                  </p>
                  <p className="font-bold text-lg text-primary-500 mt-2">
                    {formatPrice(item.sellingPrice)}
                  </p>
                </div>

                <div className="flex flex-col items-end justify-between">
                  <button
                    onClick={() => removeFromCart(item.id, item.size, item.color)}
                    className="text-status-error hover:bg-red-50 p-2 rounded"
                  >
                    <X size={20} />
                  </button>

                  <div className="flex items-center border border-gray-300 rounded">
                    <button
                      onClick={() => updateQuantity(item.id, item.size, item.color, item.quantity - 1)}
                      className="p-1 hover:bg-light-100"
                    >
                      <Minus size={16} />
                    </button>
                    <span className="px-3 py-1 font-semibold">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.size, item.color, item.quantity + 1)}
                      className="p-1 hover:bg-light-100"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Summary */}
        <div className="border rounded p-6 h-fit bg-light-100">
          <h2 className="text-lg font-bold mb-4">Order Summary</h2>

          <div className="space-y-3 mb-4 pb-4 border-b">
            <div className="flex justify-between">
              <span>Subtotal ({cartItems.length} items)</span>
              <span className="font-semibold">{formatPrice(subtotal)}</span>
            </div>

            {discount > 0 && (
              <div className="flex justify-between text-status-success">
                <span>Discount</span>
                <span className="font-semibold">-{formatPrice(discount)}</span>
              </div>
            )}

            {shippingCharge > 0 && (
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="font-semibold">{formatPrice(shippingCharge)}</span>
              </div>
            )}

            {shippingCharge === 0 && (
              <div className="text-status-success text-sm">
                ✓ Free Shipping!
              </div>
            )}
          </div>

          <div className="flex justify-between text-lg font-bold mb-6">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>

          <div className="mb-6">
            <div className="flex gap-2">
              <Input
                type="text"
                placeholder="Apply coupon"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
              />
              <Button size="sm" onClick={applyCoupon}>Apply</Button>
            </div>
            <p className="text-xs text-dark-100 mt-2">
              Try: SAVE10 or SAVE20
            </p>
          </div>

          <Button
            variant="primary"
            size="lg"
            onClick={() => navigate('/checkout')}
            className="w-full mb-3"
          >
            Proceed to Checkout
          </Button>

          <Button
            variant="outline"
            size="lg"
            onClick={() => navigate('/')}
            className="w-full"
          >
            Continue Shopping
          </Button>
        </div>
      </div>
    </div>
  );
};
