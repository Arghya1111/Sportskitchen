import React from 'react';
import { useAuth } from '../context/AuthContext';
import { X, Mail, Phone, CheckCircle, ShoppingBag } from 'lucide-react';

interface UserProfileProps {
  isOpen: boolean;
  onClose: () => void;
}

const mockOrders = [
  { id: '#SK2024-0315', date: 'March 15, 2024', status: 'Delivered', total: 6059 },
  { id: '#SK2024-0210', date: 'February 10, 2024', status: 'Delivered', total: 2299 },
];

const UserProfile: React.FC<UserProfileProps> = ({ isOpen, onClose }) => {
  const { user } = useAuth();

  if (!isOpen || !user) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black bg-opacity-50" onClick={onClose}></div>
      <div className="absolute right-0 top-0 h-full w-full max-w-2xl bg-gray-50 shadow-xl">
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b bg-white">
            <h2 className="text-2xl font-bold text-gray-900">My Profile</h2>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <X className="w-6 h-6 text-gray-600" />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-8">
            {/* User Details Section */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border">
              <div className="flex items-center space-x-4">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-3xl">{user.name?.charAt(0)?.toUpperCase() || 'U'}</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">{user.name}</h3>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 mt-2 text-gray-500">
                    <div className="flex items-center space-x-2"><Mail className="w-4 h-4" /><span className="text-sm">{user.email}</span></div>
                    <div className="flex items-center space-x-2 mt-1 sm:mt-0"><Phone className="w-4 h-4" /><span className="text-sm">{user.phone || 'Not provided'}</span></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Order History Section */}
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Order History</h3>
              <div className="space-y-4">
                {mockOrders.length > 0 ? (
                  mockOrders.map((order) => (
                    <div key={order.id} className="bg-white rounded-2xl shadow-sm border p-5">
                      <div className="flex justify-between items-start">
                        <div><p className="font-bold text-lg text-gray-800">Order {order.id}</p><p className="text-sm text-gray-500">Placed on {order.date}</p></div>
                        <div className="flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800"><CheckCircle className="w-3 h-3" /><span>{order.status}</span></div>
                      </div>
                      <div className="border-t my-4"></div>
                      <div className="text-right"><p className="text-gray-600">Total: <span className="font-bold text-gray-900">₹{order.total.toLocaleString()}</span></p></div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-10 bg-white rounded-2xl border"><ShoppingBag className="w-12 h-12 mx-auto text-gray-300" /><h4 className="mt-4 text-lg font-semibold text-gray-800">No Orders Yet</h4><p className="mt-1 text-gray-500">You haven't placed any orders with us.</p></div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;