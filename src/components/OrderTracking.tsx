import React, { useState, useEffect, useRef } from 'react';
import { X, MapPin, Clock, CheckCircle, Truck, Loader2, Search, Package } from 'lucide-react';
import { io, Socket } from 'socket.io-client';
import { useAuth } from '../context/AuthContext';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001';

interface TimelineEntry {
  status: string;
  note: string;
  created_at: string;
}

interface OrderItem {
  quantity: number;
  price: number;
  meal: { name: string; image: string; price: number };
}

interface Order {
  order_id: string;
  status: string;
  total_amount: number;
  delivery_address: { address?: string; city?: string; state?: string; pincode?: string };
  delivery_partner?: { name?: string; phone?: string };
  estimated_delivery_time?: string;
  actual_delivery_time?: string;
  items: OrderItem[];
  timeline: TimelineEntry[];
  payment_method: string;
}

const STATUS_STEPS = [
  { id: 'pending',    label: 'Order Placed' },
  { id: 'confirmed',  label: 'Order Confirmed' },
  { id: 'preparing',  label: 'Preparing Your Meals' },
  { id: 'ready',      label: 'Ready for Pickup' },
  { id: 'picked-up',  label: 'Picked Up' },
  { id: 'in-transit', label: 'Out for Delivery' },
  { id: 'delivered',  label: 'Delivered' },
];

const getStepIndex = (status: string) =>
  STATUS_STEPS.findIndex(s => s.id === status);

const formatTime = (iso?: string) => {
  if (!iso) return '';
  return new Date(iso).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
};

const getETA = (estimatedTime?: string) => {
  if (!estimatedTime) return null;
  const diff = new Date(estimatedTime).getTime() - Date.now();
  if (diff <= 0) return 'Any moment now';
  const mins = Math.ceil(diff / 60000);
  return `${mins} minute${mins !== 1 ? 's' : ''}`;
};

interface OrderTrackingProps {
  isOpen: boolean;
  onClose: () => void;
  orderId?: string | null;
}

const OrderTracking: React.FC<OrderTrackingProps> = ({ isOpen, onClose, orderId: initialOrderId }) => {
  const { token } = useAuth();
  const [searchId, setSearchId] = useState('');
  const [activeOrderId, setActiveOrderId] = useState(initialOrderId || '');
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const socketRef = useRef<Socket | null>(null);

  // When a new orderId is passed in as prop, auto-load it
  useEffect(() => {
    if (initialOrderId) {
      setActiveOrderId(initialOrderId);
    }
  }, [initialOrderId]);

  // Fetch order whenever activeOrderId changes
  useEffect(() => {
    if (!activeOrderId || !isOpen) return;

    const fetchOrder = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await fetch(`${API_BASE}/api/orders/${activeOrderId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Order not found');
        setOrder(data.order);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Could not fetch order');
        setOrder(null);
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [activeOrderId, isOpen, token]);

  // Socket.IO — real-time updates
  useEffect(() => {
    if (!activeOrderId || !order) return;

    const socket = io(API_BASE, { transports: ['websocket', 'polling'] });
    socketRef.current = socket;

    socket.on('connect', () => {
      socket.emit('join-order', activeOrderId);
    });

    socket.on('order-status-update', (data) => {
      setOrder(prev => prev ? {
        ...prev,
        status: data.status,
        timeline: data.timeline || prev.timeline,
        delivery_partner: data.deliveryPartner || prev.delivery_partner
      } : prev);
    });

    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
  }, [activeOrderId, order?.order_id]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchId.trim()) setActiveOrderId(searchId.trim().toUpperCase());
  };

  if (!isOpen) return null;

  const currentStepIndex = order ? getStepIndex(order.status) : -1;
  const eta = order ? getETA(order.estimated_delivery_time) : null;
  const isCancelled = order?.status === 'cancelled';
  const isDelivered = order?.status === 'delivered';

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black bg-opacity-50" onClick={onClose} />
      <div className="absolute right-0 top-0 h-full w-full max-w-lg bg-white shadow-xl flex flex-col">

        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b bg-blue-600 text-white">
          <div>
            <h2 className="text-xl font-bold">Track Your Order</h2>
            {order && <p className="text-blue-100 text-sm">#{order.order_id}</p>}
          </div>
          <button onClick={onClose} className="p-2 hover:bg-blue-700 rounded-full transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Search bar — always visible */}
        <div className="p-4 border-b bg-gray-50">
          <form onSubmit={handleSearch} className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                value={searchId}
                onChange={e => setSearchId(e.target.value)}
                placeholder="Enter Order ID (e.g. SK20260629001)"
                className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              Track
            </button>
          </form>
        </div>

        <div className="flex-1 overflow-y-auto">
          {/* Loading */}
          {loading && (
            <div className="flex flex-col items-center justify-center py-16">
              <Loader2 className="w-10 h-10 text-blue-600 animate-spin mb-3" />
              <p className="text-gray-500">Fetching order details...</p>
            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
              <Package className="w-14 h-14 text-gray-300 mb-4" />
              <p className="text-red-600 font-medium mb-2">{error}</p>
              <p className="text-gray-500 text-sm">Make sure you're signed in and the Order ID is correct.</p>
            </div>
          )}

          {/* No order yet */}
          {!loading && !error && !order && (
            <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
              <Truck className="w-14 h-14 text-gray-300 mb-4" />
              <p className="text-gray-600 font-medium mb-1">No active order</p>
              <p className="text-gray-400 text-sm">Enter your Order ID above to track it.</p>
            </div>
          )}

          {/* Order details */}
          {!loading && order && (
            <>
              {/* ETA / Status Banner */}
              {!isCancelled && !isDelivered && eta && (
                <div className="bg-green-50 border-b border-green-200 p-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <Truck className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-green-800 font-semibold">Arriving in {eta}</p>
                      <p className="text-green-600 text-sm capitalize">{order.status.replace('-', ' ')}</p>
                    </div>
                  </div>
                </div>
              )}

              {isDelivered && (
                <div className="bg-green-50 border-b border-green-200 p-4 flex items-center space-x-3">
                  <CheckCircle className="w-10 h-10 text-green-500 flex-shrink-0" />
                  <div>
                    <p className="text-green-800 font-semibold">Order Delivered!</p>
                    <p className="text-green-600 text-sm">Delivered at {formatTime(order.actual_delivery_time)}</p>
                  </div>
                </div>
              )}

              {isCancelled && (
                <div className="bg-red-50 border-b border-red-200 p-4 flex items-center space-x-3">
                  <X className="w-10 h-10 text-red-400 flex-shrink-0" />
                  <div>
                    <p className="text-red-800 font-semibold">Order Cancelled</p>
                    <p className="text-red-600 text-sm">This order was cancelled.</p>
                  </div>
                </div>
              )}

              {/* Mock map */}
              <div className="p-4 border-b">
                <div className="bg-gradient-to-br from-blue-100 to-green-100 rounded-lg h-40 flex items-center justify-center relative overflow-hidden">
                  <div className="relative z-10 text-center">
                    <MapPin className="w-10 h-10 text-blue-600 mx-auto mb-1" />
                    <p className="text-gray-700 font-medium text-sm">Live Tracking</p>
                    {order.delivery_partner?.name && (
                      <p className="text-gray-500 text-xs">Driver: {order.delivery_partner.name}</p>
                    )}
                  </div>
                  {!isCancelled && (
                    <div className="absolute top-1/3 right-1/4 w-3 h-3 bg-blue-600 rounded-full animate-pulse" />
                  )}
                </div>
              </div>

              {/* Driver info */}
              {order.delivery_partner?.name && (
                <div className="p-4 border-b">
                  <h3 className="font-semibold text-gray-900 mb-3">Your Driver</h3>
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-bold text-sm">
                        {order.delivery_partner.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{order.delivery_partner.name}</p>
                      {order.delivery_partner.phone && (
                        <p className="text-gray-500 text-sm">{order.delivery_partner.phone}</p>
                      )}
                    </div>
                    {order.delivery_partner.phone && (
                      <a
                        href={`tel:${order.delivery_partner.phone}`}
                        className="ml-auto bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                      >
                        Call
                      </a>
                    )}
                  </div>
                </div>
              )}

              {/* Order Progress Timeline */}
              <div className="p-4 border-b">
                <h3 className="font-semibold text-gray-900 mb-4">Order Progress</h3>
                <div className="space-y-3">
                  {STATUS_STEPS.map((step, index) => {
                    const timelineEntry = order.timeline.find(t => t.status === step.id);
                    const isCompleted = index <= currentStepIndex;
                    const isActive = index === currentStepIndex;

                    return (
                      <div key={step.id} className="flex items-start space-x-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                          isActive
                            ? 'bg-blue-600 animate-pulse'
                            : isCompleted
                              ? 'bg-green-500'
                              : 'bg-gray-200'
                        }`}>
                          {isCompleted && !isActive ? (
                            <CheckCircle className="w-4 h-4 text-white" />
                          ) : isActive ? (
                            <Clock className="w-4 h-4 text-white" />
                          ) : (
                            <div className="w-2 h-2 bg-gray-400 rounded-full" />
                          )}
                        </div>
                        <div className="flex-1">
                          <p className={`font-medium text-sm ${isCompleted ? 'text-gray-900' : 'text-gray-400'}`}>
                            {step.label}
                          </p>
                          {timelineEntry && (
                            <p className="text-xs text-gray-500">
                              {formatTime(timelineEntry.created_at)}
                              {timelineEntry.note && ` · ${timelineEntry.note}`}
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Items */}
              <div className="p-4 border-b">
                <h3 className="font-semibold text-gray-900 mb-3">Items Ordered</h3>
                <div className="space-y-2">
                  {order.items.map((item, i) => (
                    <div key={i} className="flex items-center space-x-3">
                      {item.meal?.image && (
                        <img src={item.meal.image} alt={item.meal.name} className="w-10 h-10 rounded-lg object-cover" />
                      )}
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">{item.meal?.name}</p>
                        <p className="text-xs text-gray-500">× {item.quantity}</p>
                      </div>
                      <p className="text-sm font-medium text-gray-700">₹{item.price * item.quantity}</p>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between font-bold text-gray-900 mt-3 pt-3 border-t">
                  <span>Total</span>
                  <span>₹{order.total_amount}</span>
                </div>
              </div>

              {/* Delivery address */}
              {order.delivery_address?.address && (
                <div className="p-4 bg-gray-50">
                  <h4 className="font-medium text-gray-900 mb-1 flex items-center gap-1">
                    <MapPin className="w-4 h-4 text-gray-500" /> Delivery Address
                  </h4>
                  <p className="text-gray-600 text-sm">
                    {[order.delivery_address.address, order.delivery_address.city, order.delivery_address.state, order.delivery_address.pincode]
                      .filter(Boolean).join(', ')}
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrderTracking;
