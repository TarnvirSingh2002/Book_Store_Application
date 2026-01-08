import { Link } from 'react-router-dom';
import { useCart } from '../CartContext';
import { ShoppingCart, BookOpen, Sparkles } from 'lucide-react';

const Header = () => {
  const { cart } = useCart();

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo Section */}
          <Link 
            to="/" 
            className="group flex items-center space-x-3 transition-transform duration-300 hover:scale-105 no-underline"
          >
            <div className="relative">
              <BookOpen className="w-10 h-10 text-white transition-transform duration-300 group-hover:rotate-12" />
              <Sparkles className="w-4 h-4 text-yellow-300 absolute -top-1 -right-1 animate-pulse" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white tracking-tight">
                BookStore
              </h1>
              <p className="text-xs text-indigo-100 tracking-wide">Discover Your Next Adventure</p>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="flex items-center space-x-8">
            <Link 
              to="/" 
              className="relative text-white font-medium text-lg transition-all duration-300 hover:text-yellow-300 group no-underline"
            >
              Home
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-yellow-300 transition-all duration-300 group-hover:w-full"></span>
            </Link>
            
            <Link 
              to="/cart" 
              className="relative flex items-center space-x-2 bg-white/20 backdrop-blur-md px-5 py-2.5 rounded-full text-white font-medium transition-all duration-300 hover:bg-white/30 hover:scale-105 hover:shadow-xl group no-underline"
            >
              <ShoppingCart className="w-5 h-5 transition-transform duration-300 group-hover:rotate-12" />
              <span>Cart</span>
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center shadow-lg animate-bounce">
                  {cart.length}
                </span>
              )}
            </Link>
          </nav>
        </div>
      </div>
      
      {/* Decorative bottom border */}
      <div className="h-1 bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-400"></div>
    </header>
  );
};

export default Header;