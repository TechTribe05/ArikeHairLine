import React from 'react';
import { motion } from 'framer-motion';
import ProductCard from '../Products/ProductCard';
import products from '../../data/products';

const FeaturedProducts = () => {
  const featuredProducts = products.slice(0, 6);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {featuredProducts.map((product, index) => (
        <motion.div
          key={product.id}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1 }}
        >
          <ProductCard product={product} viewMode="grid" />
        </motion.div>
      ))}
    </div>
  );
};

export default FeaturedProducts;