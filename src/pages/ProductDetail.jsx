import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useParams, Link } from 'react-router-dom';
import { FiShoppingCart, FiStar, FiTruck, FiShield, FiRefreshCw, FiShare2, FiHeart } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import products from '../data/products';
import toast from 'react-hot-toast';
import { formatNaira } from '../utils/currency'; // Add this import

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState(null);

  const product = products.find(p => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="py-20 text-center">
        <h1 className="text-3xl font-bold mb-4">Product not found</h1>
        <Link to="/shop" className="btn-primary">
          Back to Shop
        </Link>
      </div>
    );
  }

  const images = [
    product.image,
    'https://images.unsplash.com/photo-1602751184946-85ba8b8a1e8a?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1591085686350-798c0f9faa7f?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1522338140262-f46f5913618a?w=400&h=400&fit=crop'
  ];

  const variants = [
    { id: 1, name: '250ml', price: product.price },
    { id: 2, name: '500ml', price: product.price * 1.8 },
    { id: 3, name: '1L', price: product.price * 3.2 }
  ];

  const relatedProducts = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    const productToAdd = {
      ...product,
      quantity,
      variant: selectedVariant ? variants.find(v => v.id === selectedVariant)?.name : undefined
    };
    addToCart(productToAdd, quantity);
    toast.success('Added to cart!');
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: product.name,
          text: product.description,
          url: window.location.href,
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard!');
    }
  };

  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <div className="mb-8">
          <nav className="flex text-sm" aria-label="Breadcrumb">
            <ol className="inline-flex items-center space-x-1 md:space-x-3">
              <li>
                <Link to="/" className="text-gray-700 hover:text-primary-600">
                  Home
                </Link>
              </li>
              <li>
                <span className="mx-2">/</span>
              </li>
              <li>
                <Link to="/shop" className="text-gray-700 hover:text-primary-600">
                  Shop
                </Link>
              </li>
              <li>
                <span className="mx-2">/</span>
              </li>
              <li className="text-primary-600 font-semibold">
                {product.name}
              </li>
            </ol>
          </nav>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mb-4 rounded-2xl overflow-hidden bg-white shadow-xl"
            >
              <img
                src={images[selectedImage]}
                alt={product.name}
                className="w-full h-96 object-cover"
              />
            </motion.div>

            <div className="flex space-x-4">
              {images.map((img, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedImage(index)}
                  className={`w-24 h-24 rounded-lg overflow-hidden border-2 ${
                    selectedImage === index
                      ? 'border-primary-600'
                      : 'border-gray-200'
                  }`}
                >
                  <img
                    src={img}
                    alt={`Product view ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </motion.button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <span className="px-3 py-1 bg-primary-100 text-primary-600 rounded-full text-sm font-semibold">
                    {product.category}
                  </span>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={handleShare}
                    className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                  >
                    <FiShare2 />
                  </button>
                  <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                    <FiHeart />
                  </button>
                </div>
              </div>

              <h1 className="text-4xl font-bold mb-4">{product.name}</h1>

              <div className="flex items-center mb-6">
                <div className="flex items-center space-x-1 mr-4">
                  {[...Array(5)].map((_, i) => (
                    <FiStar
                      key={i}
                      className={`text-xl ${
                        i < Math.floor(product.rating)
                          ? 'text-yellow-400 fill-yellow-400'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                  <span className="ml-2 text-gray-600">
                    {product.rating} ({product.reviews} reviews)
                  </span>
                </div>
                <span className="text-green-600 font-semibold">
                  In Stock
                </span>
              </div>

              <p className="text-gray-700 text-lg mb-8">{product.description}</p>

              {/* Variants */}
              {variants.length > 0 && (
                <div className="mb-8">
                  <h3 className="font-semibold mb-4">Size</h3>
                  <div className="flex space-x-4">
                    {variants.map((variant) => (
                      <button
                        key={variant.id}
                        onClick={() => setSelectedVariant(variant.id)}
                        className={`px-6 py-3 rounded-lg border-2 transition-all ${
                          selectedVariant === variant.id
                            ? 'border-primary-600 bg-primary-50 text-primary-600'
                            : 'border-gray-300 hover:border-primary-400'
                        }`}
                      >
                        <div className="font-semibold">{variant.name}</div>
                        <div className="text-sm">{formatNaira(variant.price)}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Price */}
              <div className="mb-8">
                <div className="flex items-center space-x-4">
                  <div className="text-5xl font-bold text-primary-600">
                    {formatNaira(product.price)}
                  </div>
                  {product.originalPrice && (
                    <div className="text-2xl text-gray-500 line-through">
                      {formatNaira(product.originalPrice)}
                    </div>
                  )}
                </div>
              </div>

              {/* Quantity & Add to Cart */}
              <div className="mb-8">
                <div className="flex items-center space-x-6">
                  <div className="flex items-center space-x-4">
                    <label className="font-semibold">Quantity:</label>
                    <div className="flex items-center border rounded-lg">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="px-4 py-2 hover:bg-gray-100"
                      >
                        -
                      </button>
                      <span className="px-4 py-2 w-16 text-center">{quantity}</span>
                      <button
                        onClick={() => setQuantity(quantity + 1)}
                        className="px-4 py-2 hover:bg-gray-100"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={handleAddToCart}
                    className="flex-grow btn-primary flex items-center justify-center space-x-2"
                  >
                    <FiShoppingCart />
                    <span>Add to Cart</span>
                  </button>
                </div>
              </div>

              {/* Features */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                  <FiTruck className="text-2xl text-primary-600" />
                  <div>
                    <div className="font-semibold">Free Shipping</div>
                    <div className="text-sm text-gray-600">Over ₦75,000</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                  <FiShield className="text-2xl text-primary-600" />
                  <div>
                    <div className="font-semibold">1 Year Warranty</div>
                    <div className="text-sm text-gray-600">Guaranteed</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                  <FiRefreshCw className="text-2xl text-primary-600" />
                  <div>
                    <div className="font-semibold">30-Day Returns</div>
                    <div className="text-sm text-gray-600">Easy Returns</div>
                  </div>
                </div>
              </div>

              {/* Product Features */}
              {product.features && (
                <div className="mb-8">
                  <h3 className="font-semibold mb-4">Product Features</h3>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {product.features.map((feature, index) => (
                      <li key={index} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </motion.div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-20">
            <h2 className="text-3xl font-bold mb-8">Related Products</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <motion.div
                  key={relatedProduct.id}
                  whileHover={{ y: -5 }}
                >
                  <Link to={`/product/${relatedProduct.id}`}>
                    <div className="bg-white rounded-xl shadow-lg overflow-hidden card-hover">
                      <div className="h-48">
                        <img
                          src={relatedProduct.image}
                          alt={relatedProduct.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-4">
                        <h3 className="font-semibold mb-2">{relatedProduct.name}</h3>
                        <div className="text-primary-600 font-bold">
                          {formatNaira(relatedProduct.price)}
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;