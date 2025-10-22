import { Link, useNavigate } from 'react-router-dom';
import { Pizza, Home, Users, Trophy, User, LogOut, ShoppingCart } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { logoutUser } from '../services/authService';

export const Navbar = () => {
  const { user, userData } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logoutUser();
    navigate('/login');
  };

  if (!user) return null;

  const isAdmin = userData?.role === 'admin';

  return (
    <nav className="bg-gradient-to-r from-red-800 via-red-700 to-amber-600 text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to={isAdmin ? '/admin' : '/'} className="flex items-center space-x-2 text-2xl font-bold hover:scale-105 transition-transform">
            <Pizza className="w-8 h-8" />
            <span>Pizzart</span>
          </Link>

          {!isAdmin ? (
            <div className="flex items-center space-x-6">
              <Link to="/" className="flex items-center space-x-1 hover:text-yellow-300 transition-colors">
                <Home className="w-5 h-5" />
                <span>Home</span>
              </Link>
              <Link to="/create" className="flex items-center space-x-1 hover:text-yellow-300 transition-colors">
                <Pizza className="w-5 h-5" />
                <span>Create</span>
              </Link>
              <Link to="/community" className="flex items-center space-x-1 hover:text-yellow-300 transition-colors">
                <Users className="w-5 h-5" />
                <span>Community</span>
              </Link>
              <Link to="/contest" className="flex items-center space-x-1 hover:text-yellow-300 transition-colors">
                <Trophy className="w-5 h-5" />
                <span>Contest</span>
              </Link>
              <Link to="/profile" className="flex items-center space-x-1 hover:text-yellow-300 transition-colors">
                <User className="w-5 h-5" />
                <span>Profile</span>
              </Link>
              <button onClick={handleLogout} className="flex items-center space-x-1 hover:text-yellow-300 transition-colors">
                <LogOut className="w-5 h-5" />
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center space-x-6">
              <Link to="/admin" className="hover:text-yellow-300 transition-colors">Dashboard</Link>
              <Link to="/admin/orders" className="hover:text-yellow-300 transition-colors">Orders</Link>
              <Link to="/admin/logistics" className="hover:text-yellow-300 transition-colors">Logistics</Link>
              <Link to="/admin/profile" className="hover:text-yellow-300 transition-colors">Profile</Link>
              <button onClick={handleLogout} className="flex items-center space-x-1 hover:text-yellow-300 transition-colors">
                <LogOut className="w-5 h-5" />
                <span>Logout</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};
