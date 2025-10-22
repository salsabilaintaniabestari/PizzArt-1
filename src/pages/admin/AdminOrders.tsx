import { useState, useEffect } from 'react';
import { Package, Check, X, Truck } from 'lucide-react';
import { Navbar } from '../../components/Navbar';
import { Footer } from '../../components/Footer';
import { getOrders, updateOrderStatus, Order } from '../../services/firestoreService';

export const AdminOrders = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [filter, setFilter] = useState<Order['status'] | 'all'>('all');

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    const data = await getOrders();
    setOrders(data);
  };

  const handleUpdateStatus = async (orderId: string, status: Order['status']) => {
    await updateOrderStatus(orderId, status);
    loadOrders();
  };

  const filteredOrders = filter === 'all'
    ? orders
    : orders.filter(o => o.status === filter);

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
        <h1 className="text-5xl font-bold text-red-800 mb-8">Order Management</h1>

        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setFilter('all')}
              className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                filter === 'all'
                  ? 'bg-red-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              All Orders ({orders.length})
            </button>
            <button
              onClick={() => setFilter('pending')}
              className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                filter === 'pending'
                  ? 'bg-yellow-500 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Pending ({orders.filter(o => o.status === 'pending').length})
            </button>
            <button
              onClick={() => setFilter('processing')}
              className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                filter === 'processing'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Processing ({orders.filter(o => o.status === 'processing').length})
            </button>
            <button
              onClick={() => setFilter('delivering')}
              className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                filter === 'delivering'
                  ? 'bg-purple-500 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Delivering ({orders.filter(o => o.status === 'delivering').length})
            </button>
            <button
              onClick={() => setFilter('completed')}
              className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                filter === 'completed'
                  ? 'bg-green-500 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Completed ({orders.filter(o => o.status === 'completed').length})
            </button>
          </div>
        </div>

        {filteredOrders.length === 0 ? (
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-xl">No orders found</p>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredOrders.map(order => (
              <div key={order.id} className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex flex-wrap justify-between items-start mb-4">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Order ID</p>
                    <p className="text-xl font-bold font-mono">{order.id}</p>
                  </div>
                  <span className={`px-4 py-2 rounded-full text-sm font-semibold ${getStatusColor(order.status)}`}>
                    {order.status.toUpperCase()}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <h3 className="font-bold text-red-800 mb-2">Customer Details</h3>
                    <div className="space-y-1 text-sm">
                      <p><span className="text-gray-500">Name:</span> {order.userName}</p>
                      <p><span className="text-gray-500">Email:</span> {order.userEmail}</p>
                      <p><span className="text-gray-500">Phone:</span> {order.userPhone}</p>
                      <p><span className="text-gray-500">Address:</span> {order.userAddress}</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-bold text-red-800 mb-2">Order Details</h3>
                    <div className="space-y-2">
                      {order.pizzas.map((pizza, idx) => (
                        <div key={idx} className="flex justify-between text-sm">
                          <span>{pizza.name}</span>
                          <span className="font-semibold">Rp {pizza.totalPrice.toLocaleString()}</span>
                        </div>
                      ))}
                      <div className="flex justify-between font-bold text-lg pt-2 border-t border-gray-200">
                        <span>Total</span>
                        <span className="text-red-800">Rp {order.totalPrice.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-200">
                  {order.status === 'pending' && (
                    <>
                      <button
                        onClick={() => handleUpdateStatus(order.id!, 'processing')}
                        className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                      >
                        <Package className="w-4 h-4" />
                        <span>Start Processing</span>
                      </button>
                      <button
                        onClick={() => handleUpdateStatus(order.id!, 'cancelled')}
                        className="flex items-center space-x-2 bg-red-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-red-700 transition-colors"
                      >
                        <X className="w-4 h-4" />
                        <span>Cancel</span>
                      </button>
                    </>
                  )}

                  {order.status === 'processing' && (
                    <button
                      onClick={() => handleUpdateStatus(order.id!, 'delivering')}
                      className="flex items-center space-x-2 bg-purple-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-purple-700 transition-colors"
                    >
                      <Truck className="w-4 h-4" />
                      <span>Out for Delivery</span>
                    </button>
                  )}

                  {order.status === 'delivering' && (
                    <button
                      onClick={() => handleUpdateStatus(order.id!, 'completed')}
                      className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-green-700 transition-colors"
                    >
                      <Check className="w-4 h-4" />
                      <span>Mark as Delivered</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};
