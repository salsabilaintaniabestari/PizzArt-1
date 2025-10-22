import { Pizza, Mail, Phone, MapPin } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-red-900 via-red-800 to-amber-700 text-white mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Pizza className="w-8 h-8" />
              <span className="text-2xl font-bold">Pizzart</span>
            </div>
            <p className="text-amber-100">
              Create your masterpiece pizza with our interactive builder. Fresh ingredients, unlimited creativity!
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-amber-100">
              <li><a href="/" className="hover:text-yellow-300 transition-colors">Home</a></li>
              <li><a href="/create" className="hover:text-yellow-300 transition-colors">Create Pizza</a></li>
              <li><a href="/community" className="hover:text-yellow-300 transition-colors">Community</a></li>
              <li><a href="/contest" className="hover:text-yellow-300 transition-colors">Contest</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Contact Us</h3>
            <ul className="space-y-2 text-amber-100">
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span>+62 812-3456-7890</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>hello@pizzart.com</span>
              </li>
              <li className="flex items-center space-x-2">
                <MapPin className="w-4 h-4" />
                <span>Jakarta, Indonesia</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Opening Hours</h3>
            <ul className="space-y-2 text-amber-100">
              <li>Monday - Friday: 10:00 - 22:00</li>
              <li>Saturday - Sunday: 09:00 - 23:00</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-amber-600 mt-8 pt-8 text-center text-amber-100">
          <p>&copy; 2025 Pizzart. All rights reserved. Made with love and pizza!</p>
        </div>
      </div>
    </footer>
  );
};
