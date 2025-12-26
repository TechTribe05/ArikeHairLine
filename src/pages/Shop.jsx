// src/pages/Shop.jsx - Updated with Naira prices
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiFilter, FiGrid, FiList, FiX, FiShoppingCart, FiLock } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import ProductCard from '../components/Products/ProductCard';
import Filters from '../components/Products/Filters';
import products from '../data/products';
import toast from 'react-hot-toast';
import { convertToNaira, formatNaira } from '../utils/currency';

const Shop = () => {
  const [viewMode, setViewMode] = useState('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedSubcategory, setSelectedSubcategory] = useState('all');
  const [priceRange, setPriceRange] = useState([0, 750000]); // Updated for Naira
  const [sortBy, setSortBy] = useState('featured');
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    setIsLoggedIn(!!token);
  }, []);

  // Categories data
  const categories = [
    { 
      value: 'all', 
      label: 'All Products',
      icon: '🛍️'
    },
    { 
      value: 'Hair-attachments', 
      label: ' Hair Attachments',
      icon: '💇‍♀️',
      subcategories: [
        { value: 'all', label: 'All Hair Attachments' },
        { value: 'brazilian', label: 'Brazilian Hair' },
        { value: 'peruvian', label: 'Peruvian Hair' },
        { value: 'malaysian', label: 'Malaysian Hair' },
        { value: 'indian', label: 'Indian Hair' }
      ]
    },
    { 
      value: 'Wigs', 
      label: 'Wigs',
      icon: '👑',
      subcategories: [
        { value: 'all', label: 'All Wigs' },
        { value: 'lace-front', label: 'Lace Front Wigs' },
        { value: 'u-part', label: 'U-Part Wigs' },
        { value: 'bob', label: 'Bob Wigs' },
        { value: '360-lace', label: '360 Lace Wigs' }
      ]
    },
    { 
      value: 'hair-creams', 
      label: 'Hair Creams',
      icon: '🧴',
      subcategories: [
        { value: 'all', label: 'All Hair Creams' },
        { value: 'moisturizing', label: 'Moisturizing Creams' },
        { value: 'curl', label: 'Curl Creams' },
        { value: 'argan-oil', label: 'Argan Oil Creams' },
        { value: 'leave-in', label: 'Leave-in Creams' }
      ]
    },
    { 
      value: 'hair-dryers', 
      label: 'Hair Dryers',
      icon: '💨',
      subcategories: [
        { value: 'all', label: 'All Hair Dryers' },
        { value: 'ionic', label: 'Ionic Dryers' },
        { value: 'travel', label: 'Travel Dryers' },
        { value: 'ceramic', label: 'Ceramic Dryers' },
        { value: 'salon', label: 'Salon Dryers' }
      ]
    },
    { 
      value: 'hair-oils', 
      label: 'Hair Oils',
      icon: '🫙',
      subcategories: [
        { value: 'all', label: 'All Hair Oils' },
        { value: 'argan', label: 'Argan Oil' },
        { value: 'jojoba', label: 'Jojoba Oil' },
        { value: 'coconut', label: 'Coconut Oil' },
        { value: 'castor', label: 'Castor Oil' }
      ]
    },
    { 
      value: 'shampoos', 
      label: 'Shampoos',
      icon: '🧼',
      subcategories: [
        { value: 'all', label: 'All Shampoos' },
        { value: 'sulfate-free', label: 'Sulfate-Free' },
        { value: 'volumizing', label: 'Volumizing' },
        { value: 'repair', label: 'Repair Shampoos' },
        { value: 'color-protect', label: 'Color Protect' }
      ]
    }
  ];

  // Filter products based on selected filters
  const filteredProducts = products.filter(product => {
    if (selectedCategory !== 'all' && product.category !== selectedCategory) {
      return false;
    }
    
    if (selectedSubcategory !== 'all' && selectedCategory !== 'all' && 
        product.subcategory !== selectedSubcategory) {
      return false;
    }
    
    if (product.price < priceRange[0] || product.price > priceRange[1]) {
      return false;
    }
    
    if (searchQuery && !product.name.toLowerCase().includes(searchQuery.toLowerCase()) && 
        !product.description.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    
    return true;
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      case 'newest':
        return b.id - a.id;
      default:
        return 0;
    }
  });

  const handleAddToCart = (product) => {
    if (!isLoggedIn) {
      toast.error('Please login to add items to cart');
      navigate('/login');
      return;
    }
    
    toast.success(`${product.name} added to cart!`);
  };

  const currentCategory = categories.find(cat => cat.value === selectedCategory);

  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
            <div>
              <h1 className="text-4xl font-bold mb-2">Our Shop</h1>
              <p className="text-gray-600">
                Discover premium hair products and professional equipment
              </p>
            </div>
            
            {/* Login Status */}
            <div className="flex items-center space-x-2">
              {isLoggedIn ? (
                <div className="flex items-center space-x-2 text-green-600">
                  <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                  <span className="text-sm">Logged In</span>
                </div>
              ) : (
                <div className="flex items-center space-x-2 text-red-600">
                  <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                  <span className="text-sm">Please Login to Shop</span>
                </div>
              )}
            </div>
          </div>

          {/* Search Bar */}
          <div className="mb-6">
            <div className="relative max-w-lg">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products by name or description..."
                className="w-full px-6 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent pl-12"
              />
              <svg 
                className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5"
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
        </motion.div>

        {/* Category Tabs */}
        <div className="mb-8 overflow-x-auto">
          <div className="flex space-x-4 pb-2">
            {categories.map((category) => (
              <button
                key={category.value}
                onClick={() => {
                  setSelectedCategory(category.value);
                  setSelectedSubcategory('all');
                }}
                className={`flex items-center space-x-2 px-4 py-3 rounded-lg whitespace-nowrap transition-all duration-300 ${
                  selectedCategory === category.value
                    ? 'bg-primary-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
                }`}
              >
                <span className="text-lg">{category.icon}</span>
                <span className="font-medium">{category.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Subcategory Tabs */}
        {currentCategory?.subcategories && selectedCategory !== 'all' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h3 className="text-lg font-semibold mb-4">Filter by Type</h3>
            <div className="flex flex-wrap gap-2">
              {currentCategory.subcategories.map((subcat) => (
                <button
                  key={subcat.value}
                  onClick={() => setSelectedSubcategory(subcat.value)}
                  className={`px-4 py-2 rounded-full transition-all duration-300 ${
                    selectedSubcategory === subcat.value
                      ? 'bg-primary-100 text-primary-600 border border-primary-300'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {subcat.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Controls */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="md:hidden btn-primary flex items-center space-x-2"
          >
            {showFilters ? <FiX /> : <FiFilter />}
            <span>{showFilters ? 'Hide Filters' : 'Show Filters'}</span>
          </button>

          <div className="flex items-center space-x-4">
            <div className="text-gray-600">
              Showing {sortedProducts.length} of {products.length} products
            </div>
            
            <div className="flex items-center space-x-2 bg-white p-2 rounded-lg shadow">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded ${viewMode === 'grid' ? 'bg-primary-100 text-primary-600' : ''}`}
              >
                <FiGrid />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded ${viewMode === 'list' ? 'bg-primary-100 text-primary-600' : ''}`}
              >
                <FiList />
              </button>
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="input-field w-auto"
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters - Desktop */}
          <div className="hidden lg:block w-64 flex-shrink-0">
            <Filters
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              priceRange={priceRange}
              setPriceRange={setPriceRange}
              categories={categories}
            />
          </div>

          {/* Filters - Mobile */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="lg:hidden mb-8"
              >
                <Filters
                  selectedCategory={selectedCategory}
                  setSelectedCategory={setSelectedCategory}
                  priceRange={priceRange}
                  setPriceRange={setPriceRange}
                  categories={categories}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Products Grid */}
          <div className="flex-1">
            {sortedProducts.length > 0 ? (
              <motion.div
                layout
                className={`${
                  viewMode === 'grid'
                    ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
                    : 'space-y-6'
                }`}
              >
                <AnimatePresence>
                  {sortedProducts.map((product, index) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ delay: index * 0.05 }}
                      layout
                    >
                      <ProductCard 
                        product={product} 
                        viewMode={viewMode}
                        onAddToCart={handleAddToCart}
                        isLoggedIn={isLoggedIn}
                      />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20"
              >
                <div className="text-6xl mb-4">😔</div>
                <h3 className="text-2xl font-bold mb-2">No products found</h3>
                <p className="text-gray-600 mb-6">
                  Try adjusting your filters or search terms
                </p>
                <button
                  onClick={() => {
                    setSelectedCategory('all');
                    setSelectedSubcategory('all');
                    setSearchQuery('');
                    setPriceRange([0, 750000]);
                  }}
                  className="btn-primary"
                >
                  Reset All Filters
                </button>
              </motion.div>
            )}

            {/* Login Prompt */}
            {!isLoggedIn && sortedProducts.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-12 bg-yellow-50 border border-yellow-200 rounded-xl p-6 text-center"
              >
                <div className="flex items-center justify-center space-x-3 mb-4">
                  <FiLock className="text-2xl text-yellow-600" />
                  <h3 className="text-xl font-bold text-yellow-800">Login Required</h3>
                </div>
                <p className="text-yellow-700 mb-6">
                  You need to be logged in to add items to your cart and place orders.
                  Browse all products freely, but sign up or login to start shopping!
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button
                    onClick={() => navigate('/login')}
                    className="btn-primary"
                  >
                    Login to Account
                  </button>
                  <button
                    onClick={() => navigate('/register')}
                    className="bg-white border-2 border-primary-600 text-primary-600 px-6 py-3 rounded-lg font-semibold hover:bg-primary-50 transition-all"
                  >
                    Create New Account
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </div>

        {/* Category Info */}
        {currentCategory && selectedCategory !== 'all' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-16 bg-gradient-to-r from-primary-50 to-secondary-50 rounded-2xl p-8"
          >
            <div className="flex items-center space-x-4 mb-6">
              <span className="text-4xl">{currentCategory.icon}</span>
              <div>
                <h2 className="text-2xl font-bold">{currentCategory.label}</h2>
                <p className="text-gray-600">
                  {sortedProducts.length} products available
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl">
                <h3 className="font-bold mb-2">Premium Quality</h3>
                <p className="text-gray-600 text-sm">
                  All our {currentCategory.label.toLowerCase()} are sourced from trusted manufacturers 
                  and meet the highest quality standards.
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl">
                <h3 className="font-bold mb-2">Customer Satisfaction</h3>
                <p className="text-gray-600 text-sm">
                  Rated 4.8+ by thousands of satisfied customers. 
                  We stand behind every product we sell.
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl">
                <h3 className="font-bold mb-2">Fast Shipping</h3>
                <p className="text-gray-600 text-sm">
                  Free shipping on orders over {formatNaira(75000)}. Most orders ship within 24 hours.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Shop;