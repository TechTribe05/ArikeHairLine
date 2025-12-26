import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  FiShoppingCart, 
  FiUser, 
  FiMenu, 
  FiX, 
  FiSearch,
  FiChevronDown,
  FiHeart
} from 'react-icons/fi';
import { useCart } from '../../context/CartContext';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { cartItems } = useCart();
  const location = useLocation();
  const navigate = useNavigate();
  
  const cartItemsCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const navLinks = [
    { 
      name: 'Home', 
      path: '/',
      icon: '🏠'
    },
    { 
      name: 'Shop', 
      path: '/shop',
      icon: '🛍️',
      dropdown: [
        { name: 'All Products', path: '/shop' },
        { name: 'Hair Products', path: '/shop?category=hair-products' },
        { name: 'Equipment', path: '/shop?category=equipment' },
        { name: 'Accessories', path: '/shop?category=accessories' },
        { name: 'New Arrivals', path: '/shop?sort=new' },
      ]
    },
    { 
      name: 'Categories', 
      path: '#',
      icon: '📦',
      dropdown: [
        { name: 'Hair Dryers', path: '/shop?category=hair-dryers' },
        { name: 'Flat Irons', path: '/shop?category=flat-irons' },
        { name: 'Curling Wands', path: '/shop?category=curling-wands' },
        { name: 'Hair Care', path: '/shop?category=hair-care' },
        { name: 'Styling Products', path: '/shop?category=styling-products' },
        { name: 'Salon Equipment', path: '/shop?category=salon-equipment' },
      ]
    },
    { 
      name: 'About', 
      path: '/about',
      icon: '🏢'
    },
    { 
      name: 'Contact', 
      path: '/contact',
      icon: '📞'
    },
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery)}`);
      setIsSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <>
      {/* Top Bar */}
      <div className="bg-gradient-to-r from-primary-700 to-secondary-700 text-white py-2 px-4">
        <div className="container mx-auto flex justify-between items-center text-sm">
          <div className="flex items-center space-x-4">
            <span>🎁 Free shipping on orders over $50</span>
            <span className="hidden md:inline">|</span>
            <span className="hidden md:inline">⭐ 4.9/5 Customer Rating</span>
          </div>
          <div className="flex items-center space-x-4">
            <Link to="/track-order" className="hover:text-primary-200 transition-colors">
              Track Order
            </Link>
            <Link to="/help" className="hover:text-primary-200 transition-colors">
              Help Center
            </Link>
            <select className="bg-transparent border-none focus:outline-none">
              <option value="en">🇺🇸 English</option>
              <option value="es">🇪🇸 Español</option>
              <option value="fr">🇫🇷 Français</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-lg shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center space-x-3"
            >
              <Link to="/" className="flex items-center space-x-3 group">
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                  className="w-12 h-12 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-primary-300/50 transition-shadow"
                >
                  <span className="text-white font-bold text-2xl">A</span>
                </motion.div>
                <div>
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                    ArikeHairLine
                  </h1>
                  <p className="text-xs text-gray-500 group-hover:text-primary-600 transition-colors">
                    Premium Hair Solutions
                  </p>
                </div>
              </Link>
            </motion.div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1">
              {navLinks.map((link) => (
                <div key={link.name} className="relative group">
                  <Link
                    to={link.path}
                    className={`flex items-center space-x-2 px-4 py-3 rounded-lg font-medium transition-all duration-300 ${
                      location.pathname === link.path
                        ? 'text-primary-600 bg-primary-50'
                        : 'text-gray-700 hover:text-primary-600 hover:bg-gray-50'
                    }`}
                  >
                    <span className="text-lg">{link.icon}</span>
                    <span>{link.name}</span>
                    {link.dropdown && <FiChevronDown className="ml-1" />}
                  </Link>
                  
                  {/* Dropdown Menu */}
                  {link.dropdown && (
                    <div className="absolute left-0 top-full mt-2 w-64 bg-white rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                      <div className="py-2">
                        {link.dropdown.map((item) => (
                          <Link
                            key={item.name}
                            to={item.path}
                            className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:text-primary-600 hover:bg-gray-50 transition-colors"
                          >
                            <span className="w-2 h-2 bg-primary-500 rounded-full"></span>
                            <span>{item.name}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* Icons Section */}
            <div className="flex items-center space-x-6">
              {/* Search */}
              <div className="relative">
                <button
                  onClick={() => setIsSearchOpen(!isSearchOpen)}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <FiSearch className="text-xl text-gray-700" />
                </button>
                
                <AnimatePresence>
                  {isSearchOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 top-full mt-2 w-80 bg-white rounded-xl shadow-2xl p-4"
                    >
                      <form onSubmit={handleSearch}>
                        <div className="relative">
                          <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                          <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search products..."
                            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                            autoFocus
                          />
                        </div>
                        <div className="mt-2 text-sm text-gray-500">
                          Try: "hair dryer" or "argan oil"
                        </div>
                      </form>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Wishlist */}
              <Link to="/wishlist" className="relative p-2 hover:bg-gray-100 rounded-full transition-colors">
                <FiHeart className="text-xl text-gray-700" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  3
                </span>
              </Link>

              {/* Cart */}
              <Link to="/cart" className="relative">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <FiShoppingCart className="text-xl text-gray-700" />
                  {cartItemsCount > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-2 -right-2 bg-primary-600 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center font-bold shadow-lg"
                    >
                      {cartItemsCount}
                    </motion.span>
                  )}
                </motion.div>
              </Link>
              
              {/* User */}
              <Link to="/login">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <FiUser className="text-xl text-gray-700" />
                </motion.div>
              </Link>

              {/* Mobile Menu Button */}
              <button
                className="lg:hidden"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? (
                  <FiX className="text-2xl" />
                ) : (
                  <FiMenu className="text-2xl" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-t"
            >
              <div className="container mx-auto px-4 py-6">
                <div className="space-y-4">
                  {navLinks.map((link) => (
                    <div key={link.name}>
                      <Link
                        to={link.path}
                        className="flex items-center space-x-3 py-3 text-gray-700 hover:text-primary-600 transition-colors"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        <span className="text-xl">{link.icon}</span>
                        <span className="font-medium">{link.name}</span>
                      </Link>
                      {link.dropdown && (
                        <div className="ml-8 space-y-2 border-l-2 border-gray-100 pl-4">
                          {link.dropdown.map((item) => (
                            <Link
                              key={item.name}
                              to={item.path}
                              className="block py-2 text-gray-600 hover:text-primary-600 transition-colors"
                              onClick={() => setIsMobileMenuOpen(false)}
                            >
                              {item.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                
                {/* Mobile Search */}
                <div className="mt-6 pt-6 border-t">
                  <form onSubmit={handleSearch}>
                    <div className="relative">
                      <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search products..."
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                      />
                    </div>
                  </form>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};

export default Header;