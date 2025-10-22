import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Package, Truck, CheckCircle, Clock } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../config/firebase';
import { Order } from '../services/firestoreService';

export const Tracking = () => {
  const { orderId } = useParams();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadOrder();
  }, [orderId]);

  const loadOrder = async () => {
    if (!orderId) return;

    try {
      const orderDoc = await getDoc(doc(db, 'orders', orderId));
      if (orderDoc.exists()) {
        const data = orderDoc.data();
        setOrder({
          id: orderDoc.id,
          ...data,
          createdAt: data.createdAt.toDate(),
          updatedAt: data.updatedAt.toDate()
        } as Order);
      }
    } catch (error) {
      console.error('Error loading order:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusSteps = () => {
    const steps = [
      { status: 'pending', label: 'Order Placed', icon: Clock },
      { status: 'processing', label: 'Being Prepared', icon: Package },
      { status: 'delivering', label: 'Out for Delivery', icon: Truck },
      { status: 'completed', label: 'Delivered', icon: CheckCircle }
    ];

    const currentIndex = steps.findIndex(s => s.status === order?.status);

    return steps.map((step, idx) => ({
      ...step,
      completed: idx <= currentIndex,
      active: idx === currentIndex
    }));
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-gradient-to-br from-amber-50 via-red-50 to-yellow-50">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <p className="text-xl text-gray-600">Loading order...</p>
        </div>
        <Footer />
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen flex flex-col bg-gradient-to-br from-amber-50 via-red-50 to-yellow-50">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <p className="text-xl text-gray-600">Order not found</p>
        </div>
        <Footer />
      </div>
    );
  }

  const steps = getStatusSteps();

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-amber-50 via-red-50 to-yellow-50">
      <Navbar />

      <div className="container mx-auto px-4 py-8 flex-1">
        <h1 className="text-5xl font-bold text-red-800 text-center mb-8">Track Your Order</h1>

        <div className="max-w-4xl mx-auto space-y-8">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="flex justify-between items-start mb-8">
              <div>
                <p className="text-gray-500 mb-1">Order ID</p>
                <p className="text-2xl font-bold font-mono">{order.id}</p>
              </div>
              <div className="text-right">
                <p className="text-gray-500 mb-1">Order Date</p>
                <p className="font-semibold">
                  {new Date(order.createdAt).toLocaleDateString()}
                </p>
                <p className="text-sm text-gray-500">
                  {new Date(order.createdAt).toLocaleTimeString()}
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="absolute top-8 left-8 right-8 h-1 bg-gray-200">
                <div
                  className="h-full bg-gradient-to-r from-red-600 to-amber-500 transition-all duration-500"
                  style={{
                    width: `${(steps.filter(s => s.completed).length - 1) * (100 / (steps.length - 1))}%`
                  }}
                ></div>
              </div>

              <div className="relative grid grid-cols-4 gap-4">
                {steps.map((step, idx) => {
                  const Icon = step.icon;
                  return (
                    <div key={idx} className="flex flex-col items-center">
                      <div
                        className={`w-16 h-16 rounded-full flex items-center justify-center mb-3 transition-all ${
                          step.completed
                            ? 'bg-gradient-to-br from-red-600 to-amber-500 text-white scale-110'
                            : 'bg-gray-200 text-gray-400'
                        } ${step.active ? 'ring-4 ring-amber-300 animate-pulse' : ''}`}
                      >
                        <Icon className="w-8 h-8" />
                      </div>
                      <p
                        className={`text-center font-semibold ${
                          step.completed ? 'text-red-800' : 'text-gray-400'
                        }`}
                      >
                        {step.label}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-red-800 mb-4">Delivery Details</h3>
              <div className="space-y-3">
                <div>
                  <p className="text-gray-500 text-sm">Name</p>
                  <p className="font-semibold">{order.userName}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Phone</p>
                  <p className="font-semibold">{order.userPhone}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Address</p>
                  <p className="font-semibold">{order.userAddress}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-red-800 mb-4">Order Items</h3>
              <div className="space-y-3">
                {order.pizzas.map((pizza, idx) => (
                  <div key={idx} className="flex justify-between items-start pb-3 border-b border-gray-200 last:border-0">
                    <div>
                      <p className="font-semibold">{pizza.name}</p>
                      <p className="text-sm text-gray-500">
                        {pizza.toppings.length} toppings
                      </p>
                    </div>
                    <p className="font-bold text-red-800">
                      Rp {pizza.totalPrice.toLocaleString()}
                    </p>
                  </div>
                ))}
                <div className="flex justify-between items-center pt-3 text-xl font-bold text-red-800">
                  <span>Total</span>
                  <span>Rp {order.totalPrice.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>

          {order.status === 'completed' && (
            <div className="bg-gradient-to-r from-green-500 to-green-700 text-white rounded-xl p-8 text-center">
              <CheckCircle className="w-16 h-16 mx-auto mb-4" />
              <h3 className="text-3xl font-bold mb-2">Order Delivered!</h3>
              <p className="text-green-100">Thank you for your order. Enjoy your pizza!</p>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};
