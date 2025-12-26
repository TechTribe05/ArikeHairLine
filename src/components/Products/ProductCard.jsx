// src/components/Products/ProductCard.jsx - Updated for Naira
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiShoppingCart, FiStar, FiEye, FiLock } from 'react-icons/fi';
import { formatNaira } from '../../utils/currency';

const ProductCard = ({ product, viewMode, onAddToCart, isLoggedIn }) => {
  const handleAddToCartClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onAddToCart(product);
  };

  const formatPrice = (price) => {
    return formatNaira(price);
  };

  if (viewMode === 'list') {
    return (
      <motion.div
        whileHover={{ scale: 1.02 }}
        className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col md:flex-row"
      >
        <div className="md:w-1/4 h-48 md:h-auto">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="flex-grow p-6">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h3 className="text-xl font-bold mb-1">{product.name}</h3>
              <div className="flex items-center space-x-1 mb-2">
                {[...Array(5)].map((_, i) => (
                  <FiStar
                    key={i}
                    className={`${
                      i < Math.floor(product.rating)
                        ? 'text-yellow-400 fill-yellow-400'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
                <span className="text-sm text-gray-600 ml-2">
                  ({product.reviews})
                </span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-primary-600">
                {formatPrice(product.price)}
              </div>
              {product.originalPrice && (
                <div className="text-sm text-gray-500 line-through">
                  {formatPrice(product.originalPrice)}
                </div>
              )}
            </div>
          </div>
          
          <p className="text-gray-600 mb-4">{product.description}</p>
          
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="px-3 py-1 bg-primary-100 text-primary-600 text-xs rounded-full">
              {product.category.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
            </span>
            {product.tags?.map((tag, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
          
          <div className="flex items-center space-x-4">
            <button
              onClick={handleAddToCartClick}
              className={`flex items-center space-x-2 px-4 py-3 rounded-lg font-semibold transition-all ${
                isLoggedIn
                  ? 'bg-primary-600 text-white hover:bg-primary-700'
                  : 'bg-gray-200 text-gray-500 cursor-not-allowed'
              }`}
              disabled={!isLoggedIn}
            >
              {!isLoggedIn && <FiLock className="text-sm" />}
              <FiShoppingCart />
              <span>{isLoggedIn ? 'Add to Cart' : 'Login to Buy'}</span>
            </button>
            <Link
              to={`/product/${product.id}`}
              className="flex items-center space-x-2 text-gray-700 hover:text-primary-600 transition-colors"
            >
              <FiEye />
              <span>View Details</span>
            </Link>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="bg-white rounded-xl shadow-lg overflow-hidden card-hover"
    >
      {/* Product Image */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
        />
        
        {product.originalPrice && (
          <div className="absolute top-4 left-4 bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
            Save {formatNaira(product.originalPrice - product.price)}
          </div>
        )}
        
        <div className="absolute top-4 right-4 flex flex-col space-y-2">
          <Link to={`/product/${product.id}`}>
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-gray-100 transition-colors">
              <FiEye className="text-gray-700" />
            </div>
          </Link>
        </div>
      </div>
      
      {/* Product Info */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="font-bold text-lg mb-1 line-clamp-1">{product.name}</h3>
            <div className="flex items-center space-x-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <FiStar
                  key={i}
                  className={`${
                    i < Math.floor(product.rating)
                      ? 'text-yellow-400 fill-yellow-400'
                      : 'text-gray-300'
                  }`}
                />
              ))}
              <span className="text-sm text-gray-600 ml-1">
                {product.rating}
              </span>
            </div>
          </div>
        </div>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>
        
        <div className="flex justify-between items-center">
          <div>
            <div className="text-2xl font-bold text-primary-600">
              {formatPrice(product.price)}
            </div>
            {product.originalPrice && (
              <div className="text-sm text-gray-500 line-through">
                {formatPrice(product.originalPrice)}
              </div>
            )}
          </div>
          
          <button
            onClick={handleAddToCartClick}
            className={`p-3 rounded-full transition-all duration-300 transform hover:scale-110 shadow-lg ${
              isLoggedIn
                ? 'bg-primary-600 text-white hover:bg-primary-700'
                : 'bg-gray-200 text-gray-500 cursor-not-allowed'
            }`}
            disabled={!isLoggedIn}
          >
            {isLoggedIn ? (
              <FiShoppingCart className="text-xl" />
            ) : (
              <FiLock className="text-xl" />
            )}
          </button>
        </div>
        
        <Link
          to={`/product/${product.id}`}
          className="block w-full mt-4 text-center py-2 border-2 border-gray-300 rounded-lg font-semibold hover:border-primary-500 hover:text-primary-600 transition-colors"
        >
          View Details
        </Link>
      </div>
    </motion.div>
  );
};

export default ProductCard;