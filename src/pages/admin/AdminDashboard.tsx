import { useState, useEffect } from 'react';
import { TrendingUp, Pizza, Users, DollarSign } from 'lucide-react';
import { Navbar } from '../../components/Navbar';
import { Footer } from '../../components/Footer';
import { getOrders, Order } from '../../services/firestoreService';

export const AdminDashboard = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalRevenue: 0,
    activeOrders: 0,
    completedOrders: 0
  });

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    const data = await getOrders();
    setOrders(data);
    calculateStats(data);
  };

  const calculateStats = (orderData: Order[]) => {
    const totalOrders = orderData.length;
    const totalRevenue = orderData
      .filter(o => o.status === 'completed')
      .reduce((sum, o) => sum + o.totalPrice, 0);
    const activeOrders = orderData.filter(
      o => ['pending', 'processing', 'delivering'].includes(o.status)
    ).length;
    const completedOrders = orderData.filter(o => o.status === 'completed').length;

    setStats({ totalOrders, totalRevenue, activeOrders, completedOrders });
  };

  const recentOrders = orders.slice(0, 5);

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
        <h1 className="text-5xl font-bold text-red-800 mb-8">Admin Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-br from-blue-500 to-blue-700 text-white rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <Pizza className="w-12 h-12" />
              <TrendingUp className="w-6 h-6" />
            </div>
            <p className="text-3xl font-bold mb-1">{stats.totalOrders}</p>
            <p className="text-blue-100">Total Orders</p>
          </div>

          <div className="bg-gradient-to-br from-green-500 to-green-700 text-white rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <DollarSign className="w-12 h-12" />
              <TrendingUp className="w-6 h-6" />
            </div>
            <p className="text-3xl font-bold mb-1">Rp {(stats.totalRevenue / 1000).toFixed(0)}K</p>
            <p className="text-green-100">Total Revenue</p>
          </div>

          <div className="bg-gradient-to-br from-amber-500 to-amber-700 text-white rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <Users className="w-12 h-12" />
              <TrendingUp className="w-6 h-6" />
            </div>
            <p className="text-3xl font-bold mb-1">{stats.activeOrders}</p>
            <p className="text-amber-100">Active Orders</p>
          </div>

          <div className="bg-gradient-to-br from-purple-500 to-purple-700 text-white rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <Pizza className="w-12 h-12" />
              <TrendingUp className="w-6 h-6" />
            </div>
            <p className="text-3xl font-bold mb-1">{stats.completedOrders}</p>
            <p className="text-purple-100">Completed Orders</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-red-800 mb-6">Recent Orders</h2>

          {recentOrders.length === 0 ? (
            <p className="text-center text-gray-500 py-8">No orders yet</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-200">
                    <th className="text-left py-3 px-4">Order ID</th>
                    <th className="text-left py-3 px-4">Customer</th>
                    <th className="text-left py-3 px-4">Items</th>
                    <th className="text-left py-3 px-4">Total</th>
                    <th className="text-left py-3 px-4">Status</th>
                    <th className="text-left py-3 px-4">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map(order => (
                    <tr key={order.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4 font-mono text-sm">{order.id?.slice(0, 8)}...</td>
                      <td className="py-3 px-4">{order.userName}</td>
                      <td className="py-3 px-4">{order.pizzas.length} pizza(s)</td>
                      <td className="py-3 px-4 font-bold">Rp {order.totalPrice.toLocaleString()}</td>
                      <td className="py-3 px-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(order.status)}`}>
                          {order.status.toUpperCase()}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};
