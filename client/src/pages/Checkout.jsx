import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { Button } from '../components/common/Button';
import { Input, TextArea, Select } from '../components/common/Input';
import { validateForm } from '../utils/validation';
import { formatPrice } from '../utils/formatCurrency';

export const Checkout = () => {
  const navigate = useNavigate();
  const { cartItems, getCartTotal, clearCart } = useCart();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
  });
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [errors, setErrors] = useState({});

  if (cartItems.length === 0) {
    navigate('/cart');
    return null;
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errors = validateForm(formData, ['name', 'email', 'phone', 'address', 'city', 'state', 'pincode']);

    if (Object.keys(errors).length > 0) {
      setErrors(errors);
      return;
    }

    clearCart();
    const orderId = `ORD-${Date.now()}`;
    navigate('/order-success', { state: { orderId, formData } });
  };

  const subtotal = getCartTotal();
  const shipping = subtotal > 500 ? 0 : 50;
  const total = subtotal + shipping;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Shipping Address */}
            <div className="border rounded p-6">
              <h2 className="text-xl font-bold mb-4">Shipping Address</h2>

              <div className="space-y-4">
                <Input
                  label="Full Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  error={errors.name}
                  required
                />

                <Input
                  label="Email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  error={errors.email}
                  required
                />

                <Input
                  label="Phone Number"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  error={errors.phone}
                  required
                />

                <TextArea
                  label="Address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  error={errors.address}
                  required
                  rows="3"
                />

                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="City"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    error={errors.city}
                    required
                  />

                  <Input
                    label="State"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    error={errors.state}
                    required
                  />
                </div>

                <Input
                  label="PIN Code"
                  name="pincode"
                  value={formData.pincode}
                  onChange={handleChange}
                  error={errors.pincode}
                  required
                />
              </div>
            </div>

            {/* Payment Method */}
            <div className="border rounded p-6">
              <h2 className="text-xl font-bold mb-4">Payment Method</h2>

              <div className="space-y-3">
                {[
                  { value: 'cod', label: 'Cash on Delivery' },
                  { value: 'upi', label: 'UPI' },
                  { value: 'card', label: 'Debit/Credit Card' },
                ].map(method => (
                  <label key={method.value} className="flex items-center gap-3 p-3 border rounded cursor-pointer hover:bg-light-100">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={method.value}
                      checked={paymentMethod === method.value}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <span className="font-medium">{method.label}</span>
                  </label>
                ))}
              </div>

              {paymentMethod === 'cod' && (
                <p className="mt-4 text-sm text-dark-100 bg-blue-50 p-3 rounded">
                  ℹ️ You'll pay when your order arrives. This is a demo checkout.
                </p>
              )}

              {paymentMethod === 'upi' && (
                <div className="mt-4 p-3 bg-blue-50 rounded text-sm text-dark-100">
                  Demo UPI payment - No real transaction will be made.
                </div>
              )}

              {paymentMethod === 'card' && (
                <div className="mt-4 p-3 bg-blue-50 rounded text-sm text-dark-100">
                  Demo card payment - Use any card details. No real transaction.
                </div>
              )}
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full"
            >
              Place Demo Order
            </Button>

            <p className="text-sm text-center text-dark-100">
              🔐 This is a demonstration checkout. No real payment will be processed.
            </p>
          </form>
        </div>

        {/* Order Summary */}
        <div className="border rounded p-6 h-fit bg-light-100">
          <h2 className="text-lg font-bold mb-4">Order Summary</h2>

          <div className="space-y-3 mb-4 pb-4 border-b">
            <div className="text-sm text-dark-100">
              <p>{cartItems.length} item(s)</p>
            </div>

            {cartItems.map(item => (
              <div key={`${item.id}-${item.size}-${item.color}`} className="text-sm flex justify-between">
                <span>{item.name} x {item.quantity}</span>
                <span className="font-semibold">{formatPrice(item.sellingPrice * item.quantity)}</span>
              </div>
            ))}
          </div>

          <div className="space-y-2 mb-4 pb-4 border-b">
            <div className="flex justify-between text-sm">
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>

            <div className="flex justify-between text-sm">
              <span>Shipping</span>
              <span>{shipping === 0 ? 'FREE' : formatPrice(shipping)}</span>
            </div>
          </div>

          <div className="flex justify-between text-lg font-bold">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
