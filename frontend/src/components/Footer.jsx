import { Link } from 'react-router-dom';
import { BookOpen, Mail, Phone, Facebook, Twitter, Instagram, Heart, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-auto">
      {/* Main Footer Content */}
      <div className="bg-gradient-to-b from-gray-800 to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Brand Section */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2 group cursor-pointer">
                <BookOpen className="w-8 h-8 text-purple-400 transition-transform duration-300 group-hover:rotate-12" />
                <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  BookStore
                </h3>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Your one-stop destination for all literary adventures. Discover, explore, and immerse yourself in the world of books.
              </p>
              <div className="flex items-center space-x-2 text-gray-400 text-sm">
                <MapPin className="w-4 h-4 text-purple-400" />
                <span>Chandigarh, India</span>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold mb-4 text-white relative inline-block">
                Quick Links
                <span className="absolute -bottom-1 left-0 w-12 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400"></span>
              </h3>
              <ul className="space-y-3">
                <li>
                  <Link 
                    to="/" 
                    className="text-gray-400 hover:text-purple-400 transition-colors duration-300 flex items-center space-x-2 group no-underline"
                  >
                    <span className="w-0 h-0.5 bg-purple-400 transition-all duration-300 group-hover:w-4"></span>
                    <span>Home</span>
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/cart" 
                    className="text-gray-400 hover:text-purple-400 transition-colors duration-300 flex items-center space-x-2 group no-underline"
                  >
                    <span className="w-0 h-0.5 bg-purple-400 transition-all duration-300 group-hover:w-4"></span>
                    <span>Shopping Cart</span>
                  </Link>
                </li>
                <li>
                  <a 
                    href="#" 
                    className="text-gray-400 hover:text-purple-400 transition-colors duration-300 flex items-center space-x-2 group no-underline"
                  >
                    <span className="w-0 h-0.5 bg-purple-400 transition-all duration-300 group-hover:w-4"></span>
                    <span>About Us</span>
                  </a>
                </li>
                <li>
                  <a 
                    href="#" 
                    className="text-gray-400 hover:text-purple-400 transition-colors duration-300 flex items-center space-x-2 group no-underline"
                  >
                    <span className="w-0 h-0.5 bg-purple-400 transition-all duration-300 group-hover:w-4"></span>
                    <span>Privacy Policy</span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Section */}
            <div>
              <h3 className="text-lg font-semibold mb-4 text-white relative inline-block">
                Contact Us
                <span className="absolute -bottom-1 left-0 w-12 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400"></span>
              </h3>
              <ul className="space-y-4">
                <li>
                  <a 
                    href="mailto:support@bookstore.com" 
                    className="flex items-center space-x-3 text-gray-400 hover:text-purple-400 transition-colors duration-300 group no-underline"
                  >
                    <div className="bg-purple-900/30 p-2 rounded-lg group-hover:bg-purple-900/50 transition-colors duration-300">
                      <Mail className="w-5 h-5 text-purple-400" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Email</p>
                      <p className="text-sm">support@bookstore.com</p>
                    </div>
                  </a>
                </li>
                <li>
                  <a 
                    href="tel:+919876543210" 
                    className="flex items-center space-x-3 text-gray-400 hover:text-purple-400 transition-colors duration-300 group no-underline"
                  >
                    <div className="bg-purple-900/30 p-2 rounded-lg group-hover:bg-purple-900/50 transition-colors duration-300">
                      <Phone className="w-5 h-5 text-purple-400" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Phone</p>
                      <p className="text-sm">+91 98765 43210</p>
                    </div>
                  </a>
                </li>
              </ul>
            </div>

            {/* Social Media & Newsletter */}
            <div>
              <h3 className="text-lg font-semibold mb-4 text-white relative inline-block">
                Stay Connected
                <span className="absolute -bottom-1 left-0 w-12 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400"></span>
              </h3>
              
              {/* Social Media Icons */}
              <div className="flex space-x-3 mb-6">
                <a 
                  href="#" 
                  className="bg-purple-900/30 p-3 rounded-lg hover:bg-gradient-to-br hover:from-purple-600 hover:to-pink-600 transition-all duration-300 hover:scale-110 hover:shadow-lg group"
                >
                  <Facebook className="w-5 h-5 text-purple-400 group-hover:text-white transition-colors duration-300" />
                </a>
                <a 
                  href="#" 
                  className="bg-purple-900/30 p-3 rounded-lg hover:bg-gradient-to-br hover:from-purple-600 hover:to-pink-600 transition-all duration-300 hover:scale-110 hover:shadow-lg group"
                >
                  <Twitter className="w-5 h-5 text-purple-400 group-hover:text-white transition-colors duration-300" />
                </a>
                <a 
                  href="#" 
                  className="bg-purple-900/30 p-3 rounded-lg hover:bg-gradient-to-br hover:from-purple-600 hover:to-pink-600 transition-all duration-300 hover:scale-110 hover:shadow-lg group"
                >
                  <Instagram className="w-5 h-5 text-purple-400 group-hover:text-white transition-colors duration-300" />
                </a>
              </div>

              {/* Newsletter */}
              <div>
                <p className="text-gray-400 text-sm mb-3">Subscribe to our newsletter</p>
                <div className="flex space-x-2">
                  <input 
                    type="email" 
                    placeholder="Your email"
                    className="flex-1 px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 text-white placeholder-gray-500 text-sm transition-all duration-300"
                  />
                  <button className="bg-gradient-to-r from-purple-600 to-pink-600 px-4 py-2 rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-300 font-semibold text-sm">
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-gray-950 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm text-center md:text-left">
              &copy; 2026 BookStore. All rights reserved.
            </p>
            <div className="flex items-center space-x-1 text-gray-400 text-sm">
              <span>Made with</span>
              <Heart className="w-4 h-4 text-red-500 fill-red-500 animate-pulse" />
              <span>for book lovers</span>
            </div>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors duration-300 no-underline">
                Terms of Service
              </a>
              <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors duration-300 no-underline">
                Privacy Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;