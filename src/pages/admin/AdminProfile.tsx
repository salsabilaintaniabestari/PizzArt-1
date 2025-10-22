import { User, Mail, Shield } from 'lucide-react';
import { Navbar } from '../../components/Navbar';
import { Footer } from '../../components/Footer';
import { useAuth } from '../../contexts/AuthContext';

export const AdminProfile = () => {
  const { userData } = useAuth();

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-amber-50 via-red-50 to-yellow-50">
      <Navbar />

      <div className="container mx-auto px-4 py-8 flex-1">
        <h1 className="text-5xl font-bold text-red-800 mb-8">Admin Profile</h1>

        <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-lg p-8">
          <div className="flex items-center space-x-6 mb-8">
            <div className="w-24 h-24 bg-gradient-to-br from-red-500 to-amber-500 rounded-full flex items-center justify-center text-white font-bold text-4xl">
              {userData?.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 className="text-3xl font-bold text-red-800">{userData?.name}</h2>
              <p className="text-gray-600 flex items-center space-x-2">
                <Shield className="w-4 h-4" />
                <span>Administrator</span>
              </p>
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
              <User className="w-6 h-6 text-red-600" />
              <div>
                <p className="text-sm text-gray-500">Role</p>
                <p className="font-semibold">Administrator</p>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
              <Shield className="w-6 h-6 text-red-600" />
              <div>
                <p className="text-sm text-gray-500">Permissions</p>
                <p className="font-semibold">Full Access</p>
              </div>
            </div>
          </div>

          <div className="mt-8 p-6 bg-gradient-to-r from-red-100 to-amber-100 rounded-lg">
            <h3 className="font-bold text-red-800 mb-2">Admin Capabilities</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center space-x-2">
                <span className="text-green-600">✓</span>
                <span>Manage all orders and track status</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="text-green-600">✓</span>
                <span>Control inventory and ingredient availability</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="text-green-600">✓</span>
                <span>View sales analytics and reports</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="text-green-600">✓</span>
                <span>Manage system settings</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};
