import React, { useState } from 'react';
import { X, Minus, Plus, ShoppingBag, MapPin, Loader2, CheckCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  onOrderPlaced: (orderId: string) => void;
  onAuthClick: () => void;
}

type CartView = 'cart' | 'address' | 'placing' | 'success';

const Cart: React.FC<CartProps> = ({ isOpen, onClose, onOrderPlaced, onAuthClick }) => {
  const { items, removeItem, updateQuantity, getTotalPrice, getTotalMacros, clearCart } = useCart();
  const { isAuthenticated, token } = useAuth();
  const totalMacros = getTotalMacros();

  const [view, setView] = useState<CartView>('cart');
  const [placedOrderId, setPlacedOrderId] = useState('');
  const [error, setError] = useState('');
  const [address, setAddress] = useState({ address: '', city: '', state: '', pincode: '' });

  const handleCheckout = async () => {
    setError('');
    setView('placing');

    try {
      const res = await fetch(`${API_BASE}/api/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          items: items.map(item => ({ mealId: item.id, quantity: item.quantity })),
          deliveryAddress: address,
          paymentMethod: 'cod'
        })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to place order');

      setPlacedOrderId(data.order.order_id);
      clearCart();
      setView('success');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
      setView('address');
    }
  };

  const handleSuccessClose = () => {
    onOrderPlaced(placedOrderId);
    setView('cart');
    setAddress({ address: '', city: '', state: '', pincode: '' });
    onClose();
  };

  const resetToCart = () => {
    setView('cart');
    setError('');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black bg-opacity-50" onClick={view === 'cart' ? onClose : undefined} />
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl">
        <div className="flex h-full flex-col">

          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b">
            <h2 className="text-xl font-bold text-gray-900 flex items-center">
              <ShoppingBag className="w-6 h-6 mr-2 text-blue-600" />
              {view === 'address' ? 'Delivery Address' : view === 'success' ? 'Order Placed!' : 'Your Cart'}
            </h2>
            {view === 'cart' && (
              <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <X className="w-6 h-6" />
              </button>
            )}
            {view === 'address' && (
              <button onClick={resetToCart} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <X className="w-6 h-6" />
              </button>
            )}
          </div>

          {/* Success View */}
          {view === 'success' && (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <CheckCircle className="w-12 h-12 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Order Confirmed!</h3>
              <p className="text-gray-600 mb-1">Your meals are being prepared.</p>
              <p className="text-sm font-mono bg-gray-100 px-3 py-1 rounded text-gray-800 mb-6">
                Order ID: {placedOrderId}
              </p>
              <button
                onClick={handleSuccessClose}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition-colors"
              >
                Track My Order
              </button>
            </div>
          )}

          {/* Placing Order View */}
          {view === 'placing' && (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
              <Loader2 className="w-12 h-12 text-blue-600 animate-spin mb-4" />
              <p className="text-gray-700 font-medium">Placing your order...</p>
            </div>
          )}

          {/* Address Form View */}
          {view === 'address' && (
            <div className="flex-1 overflow-y-auto p-6">
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm mb-4">
                  {error}
                </div>
              )}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Street Address</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 text-gray-400 w-4 h-4" />
                    <input
                      type="text"
                      value={address.address}
                      onChange={e => setAddress(p => ({ ...p, address: e.target.value }))}
                      placeholder="123 Main Street, Apartment 4B"
                      className="w-full pl-9 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                    <input
                      type="text"
                      value={address.city}
                      onChange={e => setAddress(p => ({ ...p, city: e.target.value }))}
                      placeholder="Kolkata"
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
                    <input
                      type="text"
                      value={address.state}
                      onChange={e => setAddress(p => ({ ...p, state: e.target.value }))}
                      placeholder="West Bengal"
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Pincode</label>
                  <input
                    type="text"
                    value={address.pincode}
                    onChange={e => setAddress(p => ({ ...p, pincode: e.target.value }))}
                    placeholder="721302"
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                {/* Order summary */}
                <div className="bg-gray-50 rounded-lg p-4 mt-2">
                  <h4 className="text-sm font-semibold text-gray-900 mb-2">Order Summary</h4>
                  <div className="space-y-1">
                    {items.map(item => (
                      <div key={item.id} className="flex justify-between text-sm text-gray-600">
                        <span>{item.name} × {item.quantity}</span>
                        <span>₹{item.price * item.quantity}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between font-bold text-gray-900 mt-2 pt-2 border-t">
                    <span>Total</span>
                    <span>₹{getTotalPrice()}</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Payment: Cash on Delivery</p>
                </div>
              </div>
            </div>
          )}

          {view === 'address' && (
            <div className="border-t p-6">
              <button
                onClick={handleCheckout}
                disabled={!address.address.trim()}
                className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white py-3 rounded-lg font-semibold transition-colors"
              >
                Place Order — ₹{getTotalPrice()}
              </button>
            </div>
          )}

          {/* Cart View */}
          {view === 'cart' && (
            <>
              <div className="flex-1 overflow-y-auto p-6">
                {items.length === 0 ? (
                  <div className="text-center py-8">
                    <ShoppingBag className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                    <p className="text-gray-500 text-lg">Your cart is empty</p>
                    <p className="text-gray-400 text-sm">Add some meals to get started!</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {items.map((item) => (
                      <div key={item.id} className="bg-gray-50 rounded-lg p-4">
                        <div className="flex items-start space-x-3">
                          <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg" />
                          <div className="flex-1 min-w-0">
                            <h4 className="text-sm font-semibold text-gray-900 truncate">{item.name}</h4>
                            <p className="text-xs text-gray-500 mt-1">₹{item.price} each</p>
                            <div className="flex items-center justify-between mt-2">
                              <div className="flex items-center space-x-2">
                                <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-1 hover:bg-gray-200 rounded">
                                  <Minus className="w-4 h-4" />
                                </button>
                                <span className="text-sm font-medium w-8 text-center">{item.quantity}</span>
                                <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-1 hover:bg-gray-200 rounded">
                                  <Plus className="w-4 h-4" />
                                </button>
                              </div>
                              <button onClick={() => removeItem(item.id)} className="text-red-500 text-xs hover:text-red-700">
                                Remove
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {items.length > 0 && (
                <div className="border-t p-6 space-y-4">
                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="text-sm font-semibold text-gray-900 mb-3">Nutrition Summary</h4>
                    <div className="grid grid-cols-4 gap-2 text-xs">
                      <div className="text-center">
                        <div className="font-bold text-blue-600">{totalMacros.protein}g</div>
                        <div className="text-gray-500">Protein</div>
                      </div>
                      <div className="text-center">
                        <div className="font-bold text-green-600">{totalMacros.carbs}g</div>
                        <div className="text-gray-500">Carbs</div>
                      </div>
                      <div className="text-center">
                        <div className="font-bold text-orange-600">{totalMacros.fat}g</div>
                        <div className="text-gray-500">Fat</div>
                      </div>
                      <div className="text-center">
                        <div className="font-bold text-purple-600">{totalMacros.calories}</div>
                        <div className="text-gray-500">Cal</div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-lg font-bold">
                    <span>Total:</span>
                    <span>₹{getTotalPrice()}</span>
                  </div>
                  {isAuthenticated ? (
                    <button
                      onClick={() => setView('address')}
                      className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-semibold transition-colors"
                    >
                      Proceed to Checkout
                    </button>
                  ) : (
                    <button
                      onClick={onAuthClick}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition-colors"
                    >
                      Sign In to Checkout
                    </button>
                  )}
                </div>
              )}
            </>
          )}

        </div>
      </div>
    </div>
  );
};

export default Cart;
