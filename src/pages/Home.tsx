import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Pizza, Flame, Trophy, Users, Sparkles, Clock, Star, TrendingUp } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { getCommunityPosts, CommunityPost } from '../services/firestoreService';

export const Home = () => {
  const navigate = useNavigate();
  const [recentPosts, setRecentPosts] = useState<CommunityPost[]>([]);

  useEffect(() => {
    loadRecentPosts();
  }, []);

  const loadRecentPosts = async () => {
    const posts = await getCommunityPosts();
    setRecentPosts(posts.slice(0, 3));
  };

  const popularPizzas = [
    {
      name: 'Margherita Classic',
      price: 'Rp 45.000',
      image: '🍕',
      description: 'Traditional Italian perfection',
      rating: 4.8,
      orders: 342
    },
    {
      name: 'Pepperoni Paradise',
      price: 'Rp 55.000',
      image: '🍕',
      description: 'Loaded with premium pepperoni',
      rating: 4.9,
      orders: 528
    },
    {
      name: 'Veggie Supreme',
      price: 'Rp 50.000',
      image: '🍕',
      description: 'Fresh garden vegetables',
      rating: 4.7,
      orders: 285
    },
    {
      name: 'Meat Lovers',
      price: 'Rp 65.000',
      image: '🍕',
      description: 'Five types of premium meat',
      rating: 5.0,
      orders: 412
    }
  ];

  const promos = [
    {
      title: 'Weekend Special',
      discount: '30% OFF',
      desc: 'Every Saturday & Sunday',
      icon: '🎉',
      color: 'from-pink-500 to-rose-600'
    },
    {
      title: 'Student Promo',
      discount: '20% OFF',
      desc: 'Show your student ID',
      icon: '🎓',
      color: 'from-blue-500 to-cyan-600'
    },
    {
      title: 'Family Pack',
      discount: 'Buy 3 Get 1',
      desc: 'Perfect for gatherings',
      icon: '👨‍👩‍👧‍👦',
      color: 'from-amber-500 to-orange-600'
    }
  ];

  const features = [
    {
      icon: '⚡',
      title: 'Fast Delivery',
      desc: 'Hot pizza in 30 minutes or less'
    },
    {
      icon: '🌿',
      title: 'Fresh Ingredients',
      desc: 'Premium quality, locally sourced'
    },
    {
      icon: '👨‍🍳',
      title: 'Expert Chefs',
      desc: 'Trained by Italian masters'
    },
    {
      icon: '💯',
      title: 'Satisfaction Guaranteed',
      desc: '100% money-back guarantee'
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-amber-50 via-red-50 to-yellow-50">
      <Navbar />

      <section className="relative bg-gradient-to-r from-red-800 via-red-700 to-amber-600 text-white py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 text-9xl animate-pulse">🍕</div>
          <div className="absolute bottom-10 right-10 text-9xl animate-pulse" style={{ animationDelay: '1s' }}>🍕</div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-9xl animate-pulse" style={{ animationDelay: '0.5s' }}>🍕</div>
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Star className="w-6 h-6 text-yellow-300 fill-current animate-bounce" />
            <span className="text-yellow-300 font-semibold">Rated 4.9/5 by 10,000+ customers</span>
            <Star className="w-6 h-6 text-yellow-300 fill-current animate-bounce" style={{ animationDelay: '0.2s' }} />
          </div>
          <h1 className="text-6xl md:text-7xl font-bold mb-4 animate-fade-in">Welcome to Pizzart</h1>
          <p className="text-2xl md:text-3xl mb-8 text-amber-100">Create Your Perfect Pizza Masterpiece!</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => navigate('/create')}
              className="bg-white text-red-700 px-8 py-4 rounded-full text-xl font-bold hover:bg-yellow-100 transition-all transform hover:scale-110 shadow-lg flex items-center space-x-2"
            >
              <Sparkles className="w-6 h-6" />
              <span>Start Creating</span>
            </button>
            <button
              onClick={() => navigate('/community')}
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full text-xl font-bold hover:bg-white hover:text-red-700 transition-all transform hover:scale-110 shadow-lg flex items-center space-x-2"
            >
              <Users className="w-6 h-6" />
              <span>Join Community</span>
            </button>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
            >
              <div className="text-4xl mb-3">{feature.icon}</div>
              <h3 className="font-bold text-red-800 mb-1">{feature.title}</h3>
              <p className="text-sm text-gray-600">{feature.desc}</p>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-center space-x-3 mb-12">
          <Flame className="w-8 h-8 text-red-600" />
          <h2 className="text-4xl font-bold text-red-800">Popular Pizzas</h2>
          <Flame className="w-8 h-8 text-red-600" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {popularPizzas.map((pizza, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-all transform hover:-translate-y-2 cursor-pointer group"
              onClick={() => navigate('/create')}
            >
              <div className="relative">
                <div className="text-7xl text-center mb-4 group-hover:scale-110 transition-transform">{pizza.image}</div>
                <div className="absolute top-0 right-0 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold flex items-center space-x-1">
                  <TrendingUp className="w-4 h-4" />
                  <span>{pizza.orders}</span>
                </div>
              </div>
              <h3 className="text-xl font-bold text-red-800 mb-2 text-center">{pizza.name}</h3>
              <p className="text-gray-600 text-center mb-3">{pizza.description}</p>
              <div className="flex items-center justify-center mb-3">
                <Star className="w-5 h-5 text-yellow-500 fill-current" />
                <span className="font-bold ml-1">{pizza.rating}</span>
              </div>
              <p className="text-2xl font-bold text-amber-600 text-center">{pizza.price}</p>
              <button className="w-full mt-4 bg-red-600 text-white py-2 rounded-lg font-semibold hover:bg-red-700 transition-colors">
                Order Now
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gradient-to-r from-amber-100 to-red-100 py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center space-x-3 mb-12">
            <Trophy className="w-8 h-8 text-amber-600" />
            <h2 className="text-4xl font-bold text-red-800">Special Promos</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {promos.map((promo, idx) => (
              <div
                key={idx}
                className={`bg-gradient-to-br ${promo.color} text-white rounded-xl shadow-lg p-8 text-center hover:shadow-2xl transition-all transform hover:scale-105`}
              >
                <div className="text-6xl mb-4">{promo.icon}</div>
                <h3 className="text-2xl font-bold mb-2">{promo.title}</h3>
                <p className="text-5xl font-bold mb-3">{promo.discount}</p>
                <p className="text-white/90">{promo.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {recentPosts.length > 0 && (
        <section className="container mx-auto px-4 py-16">
          <div className="flex items-center justify-center space-x-3 mb-12">
            <Users className="w-8 h-8 text-blue-600" />
            <h2 className="text-4xl font-bold text-red-800">Community Highlights</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {recentPosts.map((post) => (
              <div
                key={post.id}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-all cursor-pointer"
                onClick={() => navigate('/community')}
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-amber-500 rounded-full flex items-center justify-center text-white font-bold">
                    {post.userName.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="font-bold">{post.userName}</h3>
                    <p className="text-sm text-gray-500">{post.pizza.name}</p>
                  </div>
                </div>
                <p className="text-gray-700 mb-4 line-clamp-2">{post.caption}</p>
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <span>❤️ {post.likes} likes</span>
                  <span>💬 {post.comments?.length || 0} comments</span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <button
              onClick={() => navigate('/community')}
              className="bg-blue-600 text-white px-8 py-3 rounded-full font-bold hover:bg-blue-700 transition-all transform hover:scale-105"
            >
              View All Posts
            </button>
          </div>
        </section>
      )}

      <section className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div
            onClick={() => navigate('/community')}
            className="bg-gradient-to-br from-blue-500 to-blue-700 text-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all transform hover:scale-105 cursor-pointer"
          >
            <Users className="w-12 h-12 mb-4" />
            <h3 className="text-2xl font-bold mb-2">Join Community</h3>
            <p className="text-blue-100">Share your pizza creations and get inspired by others!</p>
            <div className="mt-4 text-sm opacity-90">10,000+ active members</div>
          </div>

          <div
            onClick={() => navigate('/contest')}
            className="bg-gradient-to-br from-amber-500 to-amber-700 text-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all transform hover:scale-105 cursor-pointer"
          >
            <Trophy className="w-12 h-12 mb-4" />
            <h3 className="text-2xl font-bold mb-2">Enter Contest</h3>
            <p className="text-amber-100">Compete with other pizza artists and win prizes!</p>
            <div className="mt-4 text-sm opacity-90">Prizes worth Rp 10 Million</div>
          </div>

          <div
            onClick={() => navigate('/create')}
            className="bg-gradient-to-br from-red-500 to-red-700 text-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all transform hover:scale-105 cursor-pointer"
          >
            <Pizza className="w-12 h-12 mb-4" />
            <h3 className="text-2xl font-bold mb-2">Create Pizza</h3>
            <p className="text-red-100">Build your dream pizza with unlimited customization!</p>
            <div className="mt-4 text-sm opacity-90">50+ toppings available</div>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-r from-red-700 to-amber-600 text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <Clock className="w-16 h-16 mx-auto mb-4" />
          <h2 className="text-3xl font-bold mb-4">Open Every Day</h2>
          <p className="text-xl text-amber-100 mb-2">Monday - Friday: 10:00 - 22:00</p>
          <p className="text-xl text-amber-100">Saturday - Sunday: 09:00 - 23:00</p>
        </div>
      </section>

      <Footer />
    </div>
  );
};
