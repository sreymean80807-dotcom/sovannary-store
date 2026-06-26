import { CartItem } from '@/types';

interface CartProps {
  cart: CartItem[];
  onRemove: (productId: string) => void;
  onClear: () => void;
  onCheckout: () => Promise<void>;
}

export default function Cart({ cart, onRemove, onClear, onCheckout }: CartProps) {
  const [isCheckoutLoading, setIsCheckoutLoading] = useState(false);
  const [customerInfo, setCustomerInfo] = useState({ name: '', phone: '' });
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-lg">
      <h2 className="text-lg font-medium text-gray-900">Your Cart</h2>
      {cart.length === 0 ? (
        <p className="text-gray-500 mt-2">Your cart is empty</p>
      ) : (
        <>
          <div className="mt-4 space-y-2 max-h-60 overflow-y-auto">
            {cart.map((item) => (
              <div key={item.id} className="flex justify-between items-center">
                <div>
                  <p className="font-medium">{item.name}</p>
                  <p className="text-sm text-gray-500">
                    ${item.price.toFixed(2)} × {item.quantity}
                  </p>
                </div>
                <button
                  onClick={() => onRemove(item.id)}
                  className="text-sm text-red-600 hover:text-red-800"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="flex justify-between font-medium">
              <span>Total:</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className="mt-4 space-y-2">
              <input
                type="text"
                placeholder="Your Name"
                value={customerInfo.name}
                onChange={(e) => setCustomerInfo({...customerInfo, name: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                value={customerInfo.phone}
                onChange={(e) => setCustomerInfo({...customerInfo, phone: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>
            <div className="mt-4 flex space-x-2">
              <button
                onClick={onClear}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Clear Cart
              </button>
              <button
                onClick={onCheckout}
                disabled={isCheckoutLoading || cart.length === 0}
                className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-md text-sm font-medium hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isCheckoutLoading ? 'Sending...' : 'Send Order via Telegram'}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
