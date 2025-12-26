// src/components/Products/Filters.jsx - Updated for Naira
import React from 'react';
import { FiDollarSign, FiTag } from 'react-icons/fi';
import { formatNaira } from '../../utils/currency';

const Filters = ({ 
  selectedCategory, 
  setSelectedCategory, 
  priceRange, 
  setPriceRange,
  categories 
}) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg">
      <h3 className="text-lg font-bold mb-6 flex items-center">
        <FiTag className="mr-2" />
        Filters
      </h3>
      
      {/* Categories */}
      <div className="mb-8">
        <h4 className="font-semibold mb-4">Categories</h4>
        <div className="space-y-2">
          {categories.map((category) => (
            <label key={category.value} className="flex items-center space-x-3 cursor-pointer">
              <input
                type="radio"
                name="category"
                value={category.value}
                checked={selectedCategory === category.value}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-4 h-4 text-primary-600 focus:ring-primary-500"
              />
              <span className="text-gray-700 flex items-center space-x-2">
                <span>{category.icon}</span>
                <span>{category.label}</span>
              </span>
            </label>
          ))}
        </div>
      </div>
      
      {/* Price Range */}
      <div className="mb-8">
        <h4 className="font-semibold mb-4 flex items-center">
          <FiDollarSign className="mr-2" />
          Price Range (₦)
        </h4>
        <div className="px-2">
          <input
            type="range"
            min="0"
            max="750000"
            step="10000"
            value={priceRange[1]}
            onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between mt-2">
            <span className="text-sm text-gray-600">{formatNaira(priceRange[0])}</span>
            <span className="text-sm text-gray-600">{formatNaira(priceRange[1])}</span>
          </div>
        </div>
      </div>
      
      {/* Stock Status */}
      <div className="mb-8">
        <h4 className="font-semibold mb-4">Stock Status</h4>
        <div className="space-y-2">
          <label className="flex items-center space-x-3 cursor-pointer">
            <input
              type="checkbox"
              className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
              defaultChecked
            />
            <span className="text-gray-700">In Stock</span>
          </label>
          <label className="flex items-center space-x-3 cursor-pointer">
            <input
              type="checkbox"
              className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
            />
            <span className="text-gray-700">On Sale</span>
          </label>
        </div>
      </div>
      
      <button
        onClick={() => {
          setSelectedCategory('all');
          setPriceRange([0, 750000]);
        }}
        className="w-full py-2 border-2 border-gray-300 rounded-lg font-semibold hover:border-primary-500 hover:text-primary-600 transition-colors"
      >
        Clear All Filters
      </button>
    </div>
  );
};

export default Filters;