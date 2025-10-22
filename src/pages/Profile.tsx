import { useState, useEffect } from 'react';
import { User, MapPin, Phone, Mail, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { useAuth } from '../contexts/AuthContext';
import { getUserOrders, Order } from '../services/firestoreService';

export const Profile = () => {
  const navigate = useNavigate();
  const { userData } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [activeTab, setActiveTab] = useState<'profile' | 'orders'>('profile');

  useEffect(() => {
    if (userData?.uid) {
      loadOrders();
    }
  }, [userData]);

  const loadOrders = async () => {
    const data = await getUserOrders(userData?.uid!);
    setOrders(data);
  };

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'processing': return 'bg-blue-100 text-blue-800';
      case 'delivering': return 'bg-purple-100 text-purple-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-amber-50 via-red-50 to-yellow-50">
      <Navbar />

      <div className="container mx-auto px-4 py-8 flex-1">
        <h1 className="text-5xl font-bold text-red-800 text-center mb-8">My Profile</h1>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-8">
            <div className="flex border-b border-gray-200">
              <button
                onClick={() => setActiveTab('profile')}
                className={`flex-1 py-4 font-semibold transition-colors ${
                  activeTab === 'profile'
                    ? 'bg-red-600 text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                Profile Information
              </button>
              <button
                onClick={() => setActiveTab('orders')}
                className={`flex-1 py-4 font-semibold transition-colors ${
                  activeTab === 'orders'
                    ? 'bg-red-600 text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                Order History
              </button>
            </div>

            {activeTab === 'profile' ? (
              <div className="p-8">
                <div className="flex items-center space-x-6 mb-8">
                  <div className="w-24 h-24 bg-gradient-to-br from-red-500 to-amber-500 rounded-full flex items-center justify-center text-white font-bold text-4xl">
                    {userData?.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-red-800">{userData?.name}</h2>
                    <p className="text-gray-600">{userData?.role === 'admin' ? 'Administrator' : 'Pizza Lover'}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                    <Mail className="w-6 h-6 text-red-600" />
                    <div>
                      <p className="text-sm text-gray-500">Email</p>
                      <p className="font-semibold">{userData?.email}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                    <Phone className="w-6 h-6 text-red-600" />
                    <div>
                      <p className="text-sm text-gray-500">Phone</p>
                      <p className="font-semibold">{userData?.phone || 'Not provided'}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                    <MapPin className="w-6 h-6 text-red-600" />
                    <div>
                      <p className="text-sm text-gray-500">Address</p>
                      <p className="font-semibold">{userData?.address || 'Not provided'}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                    <Clock className="w-6 h-6 text-red-600" />
                    <div>
                      <p className="text-sm text-gray-500">Member Since</p>
                      <p className="font-semibold">
                        {new Date(userData?.createdAt!).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-8">
                {orders.length === 0 ? (
                  <div className="text-center py-16">
                    <p className="text-gray-500 text-xl mb-4">No orders yet</p>
                    <button
                      onClick={() => navigate('/create')}
                      className="bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors"
                    >
                      Create Your First Pizza
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {orders.map(order => (
                      <div
                        key={order.id}
                        className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-all cursor-pointer"
                        onClick={() => navigate(`/tracking/${order.id}`)}
                      >
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <p className="text-sm text-gray-500">Order ID</p>
                            <p className="font-mono font-semibold">{order.id}</p>
                          </div>
                          <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(order.status)}`}>
                            {order.status.toUpperCase()}
                          </span>
                        </div>

                        <div className="space-y-2 mb-4">
                          {order.pizzas.map((pizza, idx) => (
                            <div key={idx} className="flex justify-between text-sm">
                              <span>{pizza.name}</span>
                              <span className="font-semibold">Rp {pizza.totalPrice.toLocaleString()}</span>
                            </div>
                          ))}
                        </div>

                        <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                          <p className="text-sm text-gray-500">
                            {new Date(order.createdAt).toLocaleDateString()} at{' '}
                            {new Date(order.createdAt).toLocaleTimeString()}
                          </p>
                          <p className="text-xl font-bold text-red-800">
                            Rp {order.totalPrice.toLocaleString()}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};
