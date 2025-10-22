import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Phone, CreditCard, DollarSign, Wallet } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { useAuth } from '../contexts/AuthContext';
import { createOrder, Pizza } from '../services/firestoreService';

export const Checkout = () => {
  const navigate = useNavigate();
  const { userData } = useAuth();
  const [cart, setCart] = useState<Pizza[]>([]);
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'ewallet' | 'transfer'>('cod');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const cartData = localStorage.getItem('cart');
    if (cartData) {
      setCart(JSON.parse(cartData));
    } else {
      navigate('/create');
    }
  }, [navigate]);

  const calculateTotal = () => {
    return cart.reduce((sum, pizza) => sum + pizza.totalPrice, 0);
  };

  const handleCheckout = async () => {
    if (!address || !phone) {
      alert('Please fill in all required fields');
      return;
    }

    setLoading(true);

    try {
      const order = {
        userId: userData?.uid || '',
        userName: userData?.name || '',
        userEmail: userData?.email || '',
        userAddress: address,
        userPhone: phone,
        pizzas: cart,
        totalPrice: calculateTotal(),
        paymentMethod,
        status: 'pending' as const,
        createdAt: new Date(),
        updatedAt: new Date()
      };

      const orderId = await createOrder(order);
      localStorage.removeItem('cart');
      navigate(`/tracking/${orderId}`);
    } catch (error) {
      console.error('Error creating order:', error);
      alert('Failed to create order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-amber-50 via-red-50 to-yellow-50">
      <Navbar />

      <div className="container mx-auto px-4 py-8 flex-1">
        <h1 className="text-5xl font-bold text-red-800 text-center mb-8">Checkout</h1>

        <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-red-800 mb-4">Delivery Information</h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Full Name</label>
                  <input
                    type="text"
                    value={userData?.name || ''}
                    disabled
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-100"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">Phone Number *</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+62 812-3456-7890"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">Delivery Address *</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                    <textarea
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Street, City, Province, Postal Code"
                      rows={3}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      required
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-red-800 mb-4">Payment Method</h2>

              <div className="space-y-3">
                <label className="flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all hover:bg-gray-50">
                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    checked={paymentMethod === 'cod'}
                    onChange={() => setPaymentMethod('cod')}
                    className="w-5 h-5 text-red-600"
                  />
                  <DollarSign className="w-6 h-6 text-green-600 ml-3 mr-2" />
                  <span className="font-semibold">Cash on Delivery (COD)</span>
                </label>

                <label className="flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all hover:bg-gray-50">
                  <input
                    type="radio"
                    name="payment"
                    value="ewallet"
                    checked={paymentMethod === 'ewallet'}
                    onChange={() => setPaymentMethod('ewallet')}
                    className="w-5 h-5 text-red-600"
                  />
                  <Wallet className="w-6 h-6 text-blue-600 ml-3 mr-2" />
                  <span className="font-semibold">E-Wallet (GoPay, OVO, DANA)</span>
                </label>

                <label className="flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all hover:bg-gray-50">
                  <input
                    type="radio"
                    name="payment"
                    value="transfer"
                    checked={paymentMethod === 'transfer'}
                    onChange={() => setPaymentMethod('transfer')}
                    className="w-5 h-5 text-red-600"
                  />
                  <CreditCard className="w-6 h-6 text-purple-600 ml-3 mr-2" />
                  <span className="font-semibold">Bank Transfer</span>
                </label>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-20">
              <h2 className="text-2xl font-bold text-red-800 mb-4">Order Summary</h2>

              <div className="space-y-3 mb-4">
                {cart.map((pizza, idx) => (
                  <div key={idx} className="flex justify-between items-start pb-3 border-b border-gray-200">
                    <div className="flex-1">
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
              </div>

              <div className="space-y-2 mb-4 pt-4 border-t-2 border-gray-300">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>Rp {calculateTotal().toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Delivery Fee</span>
                  <span>Rp 10.000</span>
                </div>
                <div className="flex justify-between text-2xl font-bold text-red-800 pt-2">
                  <span>Total</span>
                  <span>Rp {(calculateTotal() + 10000).toLocaleString()}</span>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                disabled={loading || !address || !phone}
                className="w-full bg-gradient-to-r from-red-700 to-amber-600 text-white py-4 rounded-lg font-bold hover:from-red-800 hover:to-amber-700 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Processing...' : 'Place Order'}
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};
