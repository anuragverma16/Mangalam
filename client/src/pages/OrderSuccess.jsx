import { useLocation, useNavigate } from 'react-router-dom';
import { CheckCircle, Download, MessageSquare } from 'lucide-react';
import { Button } from '../components/common/Button';
import { siteConfig } from '../config/siteConfig';

export const OrderSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const orderId = location.state?.orderId || `ORD-${Date.now()}`;

  return (
    <div className="max-w-2xl mx-auto px-4 py-16 text-center">
      <div className="mb-6">
        <CheckCircle size={64} className="mx-auto text-status-success" />
      </div>

      <h1 className="text-4xl font-bold text-dark-50 mb-2">Order Confirmed!</h1>
      <p className="text-dark-100 mb-6">Thank you for your order. This is a demo order.</p>

      <div className="bg-light-100 rounded p-6 mb-6 text-left">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-dark-100 text-sm">Order ID</p>
            <p className="font-bold text-lg text-primary-500">{orderId}</p>
          </div>
          <div>
            <p className="text-dark-100 text-sm">Order Date</p>
            <p className="font-bold text-lg">{new Date().toLocaleDateString()}</p>
          </div>
        </div>
      </div>

      <div className="border rounded p-6 mb-6 text-left">
        <h2 className="font-bold text-lg mb-3">What's Next?</h2>
        <ul className="space-y-2 text-dark-100">
          <li>✓ Order confirmation email will be sent</li>
          <li>✓ You can track your order status anytime</li>
          <li>✓ Delivery address confirmed</li>
          <li>✓ 7-day return policy applies</li>
        </ul>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded p-4 mb-6 text-left text-sm text-blue-800">
        <p className="font-semibold mb-2">ℹ️ Demo Order Note</p>
        <p>This is a demonstration order. No real payment has been processed. This confirms the checkout flow is working correctly.</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button
          variant="primary"
          onClick={() => navigate('/')}
        >
          Continue Shopping
        </Button>

        <a
          href={`https://wa.me/${siteConfig.whatsapp.replace(/\D/g, '')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 bg-green-600 text-white px-6 py-2.5 rounded font-medium hover:bg-green-700 transition-colors"
        >
          <MessageSquare size={20} />
          Contact on WhatsApp
        </a>
      </div>

      <div className="mt-12 text-dark-100 text-sm">
        <p>Have questions? <a href={`mailto:${siteConfig.email}`} className="text-primary-500 hover:underline">Contact Support</a></p>
      </div>
    </div>
  );
};
