import { useCart } from '../context/CartContext';
import { ShoppingCart, User, Zap, LogOut, Truck, ChevronDown, UserCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import React, { useState, useEffect, useRef } from 'react';

interface HeaderProps {
  onCartClick: () => void;
  onAuthClick: () => void;
  onTrackOrderClick: () => void;
  onProfileClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onCartClick, onAuthClick, onTrackOrderClick, onProfileClick }) => {
  const { items } = useCart();
  const { isAuthenticated, user, signOut } = useAuth();
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const [activeLink, setActiveLink] = useState('');
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    // For entry animation
    setIsMounted(true);
  }, []);

  const handleSignOut = () => {
    setIsUserMenuOpen(false);
    signOut();
  };

  // Function to handle link clicks
  const handleLinkClick = (sectionId: string) => {
    setActiveLink(sectionId);
    
    // Smooth scroll to the section
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Update active link based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['categories', 'nutrition', 'plans', 'about'];
      const scrollPosition = window.scrollY + 100; // Add offset for header height
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveLink(section);
            break;
          }
        }
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40 transition-transform duration-500 ${
      isMounted ? 'translate-y-0' : '-translate-y-full'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-green-500 rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Sports Kitchen</h1>
                <p className="text-xs text-gray-500">Athlete Nutrition</p>
              </div>
            </div>
          </div>
          
          <nav className="hidden md:flex space-x-8">
            <a 
              href="#categories" 
              onClick={(e) => { e.preventDefault(); handleLinkClick('categories'); }}
              className={`text-gray-700 hover:text-blue-600 font-medium transition-colors border-b-2 pb-1 ${
                activeLink === 'categories' ? 'border-blue-600 text-blue-600' : 'border-transparent'
              }`}
            >
              Meals
            </a>
            <a 
              href="#nutrition" 
              onClick={(e) => { e.preventDefault(); handleLinkClick('nutrition'); }}
              className={`text-gray-700 hover:text-blue-600 font-medium transition-colors border-b-2 pb-1 ${
                activeLink === 'nutrition' ? 'border-blue-600 text-blue-600' : 'border-transparent'
              }`}
            >
              Nutrition
            </a>
            <a 
              href="#plans" 
              onClick={(e) => { e.preventDefault(); handleLinkClick('plans'); }}
              className={`text-gray-700 hover:text-blue-600 font-medium transition-colors border-b-2 pb-1 ${
                activeLink === 'plans' ? 'border-blue-600 text-blue-600' : 'border-transparent'
              }`}
            >
              Plans
            </a>
            <a 
              href="#about" 
              onClick={(e) => { e.preventDefault(); handleLinkClick('about'); }}
              className={`text-gray-700 hover:text-blue-600 font-medium transition-colors border-b-2 pb-1 ${
                activeLink === 'about' ? 'border-blue-600 text-blue-600' : 'border-transparent'
              }`}
            >
              About
            </a>
          </nav>

          <div className="flex items-center space-x-4">
            {isAuthenticated ? (
              <div className="relative" ref={userMenuRef}>
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center space-x-2 p-1 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-green-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold text-sm">
                      {user?.name?.charAt(0) || 'U'}
                    </span>
                  </div>
                  <div className="hidden md:block text-right">
                    <p className="text-sm font-medium text-gray-900">{user?.name}</p>
                    <p className="text-xs text-gray-500">View Account</p>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${isUserMenuOpen ? 'rotate-180' : ''}`} />
                </button>
                {isUserMenuOpen && (
                  <div className="absolute right-0 mt-2 w-60 bg-white rounded-lg shadow-xl border border-gray-200 py-2">
                    <div className="px-4 py-2 border-b mb-2">
                      <p className="font-semibold text-gray-900 truncate">{user?.name}</p>
                      <p className="text-sm text-gray-500 truncate">{user?.email}</p>
                    </div>
                    <button onClick={() => { onProfileClick(); setIsUserMenuOpen(false); }} className="w-full text-left flex items-center space-x-3 px-4 py-2 text-gray-700 hover:bg-gray-100 transition-colors">
                      <UserCircle className="w-5 h-5 text-gray-500" />
                      <span>My Profile</span>
                    </button>
                    <button onClick={() => { onTrackOrderClick(); setIsUserMenuOpen(false); }} className="w-full text-left flex items-center space-x-3 px-4 py-2 text-gray-700 hover:bg-gray-100 transition-colors">
                      <Truck className="w-5 h-5 text-gray-500" />
                      <span>Track Order</span>
                    </button>
                    <button onClick={handleSignOut} className="w-full text-left flex items-center space-x-3 px-4 py-2 text-gray-700 hover:bg-gray-100 transition-colors">
                      <LogOut className="w-5 h-5 text-gray-500" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button 
                onClick={onAuthClick}
                className="bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600 text-white px-4 py-2 rounded-lg font-semibold transition-all flex items-center space-x-2"
              >
                <User className="w-5 h-5" />
                <span>Sign In</span>
              </button>
            )}
            <button 
              onClick={onCartClick}
              className="relative p-2 text-gray-600 hover:text-blue-600 transition-colors"
            >
              <ShoppingCart className="w-6 h-6" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;