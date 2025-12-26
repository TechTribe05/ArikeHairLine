import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { FiChevronRight } from 'react-icons/fi';

const Navigation = () => {
  const location = useLocation();
  const [breadcrumbs, setBreadcrumbs] = useState([]);

  useEffect(() => {
    const pathArray = location.pathname.split('/').filter(x => x);
    const breadcrumbArray = pathArray.map((segment, index) => {
      const path = '/' + pathArray.slice(0, index + 1).join('/');
      let name = segment.charAt(0).toUpperCase() + segment.slice(1);
      
      // Custom names for specific routes
      if (segment === 'shop') name = 'Products';
      if (path.includes('/product/')) name = 'Product Details';
      
      return { name, path };
    });
    
    // Add home as first breadcrumb
    setBreadcrumbs([{ name: 'Home', path: '/' }, ...breadcrumbArray]);
  }, [location.pathname]);

  return (
    <nav className="bg-white border-b border-gray-200 py-4">
      <div className="container mx-auto px-4">
        <div className="flex items-center space-x-2 text-sm">
          {breadcrumbs.map((crumb, index) => (
            <div key={crumb.path} className="flex items-center">
              {index > 0 && (
                <FiChevronRight className="text-gray-400 mx-2" />
              )}
              <Link
                to={crumb.path}
                className={`transition-colors ${
                  index === breadcrumbs.length - 1
                    ? 'text-primary-600 font-semibold'
                    : 'text-gray-600 hover:text-primary-600'
                }`}
              >
                {crumb.name}
              </Link>
            </div>
          ))}
        </div>
        
        {/* Quick Actions */}
        {location.pathname === '/shop' && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-wrap gap-2 mt-4"
          >
            <Link
              to="/shop?category=hair-products&sort=featured"
              className="px-4 py-2 bg-primary-50 text-primary-600 rounded-full text-sm font-medium hover:bg-primary-100 transition-colors"
            >
              Featured
            </Link>
            <Link
              to="/shop?sort=new"
              className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors"
            >
              New Arrivals
            </Link>
            <Link
              to="/shop?sort=sale"
              className="px-4 py-2 bg-red-50 text-red-600 rounded-full text-sm font-medium hover:bg-red-100 transition-colors"
            >
              On Sale
            </Link>
            <Link
              to="/shop?category=equipment"
              className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors"
            >
              Equipment
            </Link>
          </motion.div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;