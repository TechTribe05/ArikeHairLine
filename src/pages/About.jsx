// src/pages/About.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { FiAward, FiUsers, FiGlobe, FiHeart } from 'react-icons/fi';
import { FaInstagram, FaTiktok, FaThreads } from 'react-icons/fa6';

const About = () => {
  const stats = [
    { icon: <FiUsers />, value: '10,000+', label: 'Happy Customers' },
    { icon: <FiGlobe />, value: '50+', label: 'State Served' },
    { icon: <FiAward />, value: '5+', label: 'Years Experience' },
    { icon: <FiHeart />, value: '98%', label: 'Satisfaction Rate' },
  ];

  // Team members data with image URLs (you can replace these with actual image URLs)
  const teamMembers = [
    { 
      name: 'Nofisat Egberongbe', 
      role: 'Founder & CEO', 
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=face',
      description: 'Dedicated to ensuring the highest quality products and customer satisfaction.',
      instagram: 'https://instagram.com/nofisat',
      tiktok: 'https://tiktok.com/@nofisat',
      threads: 'https://threads.net/@nofisat'
    },
    { 
      name: 'Sandra Remilekun', 
      role: 'Product Director', 
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face',
      description: 'Passionate about sourcing premium products that exceed customer expectations.',
      instagram: 'https://instagram.com/sandra',
      tiktok: 'https://tiktok.com/@sandra',
      threads: 'https://threads.net/@sandra'
    },
    { 
      name: 'Jessica Williams', 
      role: 'Operations Manager', 
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face',
      description: 'Ensuring every customer receives exceptional service and support.',
      instagram: 'https://instagram.com/jessica',
      tiktok: 'https://tiktok.com/@jessica',
      threads: 'https://threads.net/@jessica'
    },
  ];

  // Company social links - ONLY Instagram, TikTok, and Thread
  const companySocialLinks = [
    {
      platform: 'Instagram',
      icon: <FaInstagram className="w-5 h-5" />,
      url: 'https://instagram.com/arikehairpalace',
      handle: '@arikehairpalace',
      color: 'bg-gradient-to-br from-purple-500 to-pink-500'
    },
    {
      platform: 'TikTok',
      icon: <FaTiktok className="w-5 h-5" />,
      url: 'https://tiktok.com/@arikehairpalace',
      handle: '@arikehairpalace',
      color: 'bg-black'
    },
    {
      platform: 'Thread',
      icon: <FaThreads className="w-5 h-5" />,
      url: 'https://threads.net/@arikehairpalace',
      handle: '@arikehairpalace',
      color: 'bg-gradient-to-br from-gray-700 to-gray-900'
    }
  ];

  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        {/* Hero Section - Social icons REMOVED from here */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-bold mb-6">About ArikeHairLine</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We are dedicated to providing premium hair products and professional equipment 
            to stylists, salons, and hair enthusiasts worldwide.
          </p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="text-center p-6 bg-white rounded-xl shadow-lg"
            >
              <div className="text-3xl text-primary-600 mb-2 flex justify-center">
                {stat.icon}
              </div>
              <div className="text-3xl font-bold mb-2">{stat.value}</div>
              <div className="text-gray-600">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-gradient-to-br from-primary-50 to-white p-8 rounded-2xl"
          >
            <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
            <p className="text-gray-700">
              To empower hair professionals and enthusiasts with high-quality, 
              innovative products that enhance creativity and deliver exceptional results.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-br from-secondary-50 to-white p-8 rounded-2xl"
          >
            <h2 className="text-2xl font-bold mb-4">Our Vision</h2>
            <p className="text-gray-700">
              To become the world's most trusted source for professional hair care 
              products, setting industry standards for quality and innovation.
            </p>
          </motion.div>
        </div>

        {/* Story Section - "Follow Our Journey" section REMOVED */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="bg-gradient-to-r from-primary-50 to-secondary-50 p-8 md:p-12 rounded-2xl">
            <h2 className="text-3xl font-bold mb-6 text-center">Our Story</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <p className="text-gray-700 mb-4">
                  Founded in 2018, ArikeHairLine began with a simple vision: to provide 
                  salon-quality products directly to professionals and enthusiasts. 
                  What started as a small boutique has grown into a trusted supplier 
                  serving thousands of customers nationwide.
                </p>
                <p className="text-gray-700">
                  Our commitment to quality, innovation, and customer satisfaction has 
                  made us the go-to destination for hair professionals seeking premium 
                  products and equipment.
                </p>
              </div>
              <div className="flex justify-center">
                <div className="relative w-64 h-64 md:w-80 md:h-80">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full opacity-20 blur-xl"></div>
                  <div className="relative w-full h-full bg-white rounded-full shadow-2xl overflow-hidden border-8 border-white">
                    <img 
                      src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&h=800&fit=crop" 
                      alt="Our Story" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Team Section - Social icons KEPT here */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-8">Meet Our Team</h2>
          <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
            Our dedicated team of professionals is committed to providing you with 
            the best products and service in the industry.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden group hover:shadow-2xl transition-all duration-300"
              >
                {/* Team Member Image */}
                <div className="relative h-72 overflow-hidden">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                    className="w-full h-full"
                  >
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                {/* Team Member Info */}
                <div className="p-6 text-center">
                  <h3 className="text-xl font-bold mb-2">{member.name}</h3>
                  <p className="text-primary-600 font-semibold mb-4">{member.role}</p>
                  <p className="text-gray-600 mb-6">{member.description}</p>
                  
                  {/* Social Links - ONLY Instagram, TikTok, and Thread - KEPT HERE */}
                  <div className="flex justify-center space-x-3">
                    {/* Instagram */}
                    <motion.a
                      href={member.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 text-white rounded-full flex items-center justify-center shadow hover:shadow-lg transition-all"
                      aria-label={`${member.name} on Instagram`}
                    >
                      <FaInstagram className="w-5 h-5" />
                    </motion.a>
                    
                    {/* TikTok */}
                    <motion.a
                      href={member.tiktok}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center shadow hover:shadow-lg transition-all"
                      aria-label={`${member.name} on TikTok`}
                    >
                      <FaTiktok className="w-5 h-5" />
                    </motion.a>
                    
                    {/* Thread */}
                    <motion.a
                      href={member.threads}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-10 h-10 bg-gray-800 text-white rounded-full flex items-center justify-center shadow hover:shadow-lg transition-all"
                      aria-label={`${member.name} on Thread`}
                    >
                      <FaThreads className="w-5 h-5" />
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Social Media Section - ONLY Instagram, TikTok, and Thread - KEPT HERE */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="bg-gradient-to-r from-primary-50 to-secondary-50 rounded-2xl p-8 md:p-12">
            <h2 className="text-3xl font-bold text-center mb-6">Connect With Us</h2>
            <p className="text-gray-700 text-center max-w-2xl mx-auto mb-8">
              Follow us on social media for the latest updates, hair care tips, 
              exclusive offers, and behind-the-scenes content.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {companySocialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <div className="flex items-center space-x-4 mb-4">
                    <div className={`${social.color} text-white w-12 h-12 rounded-full flex items-center justify-center`}>
                      {social.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">{social.platform}</h3>
                      <p className="text-gray-600 text-sm">{social.handle}</p>
                    </div>
                  </div>
                  <p className="text-gray-600">
                    {social.platform === 'Instagram' && 'Follow for hair tutorials and product launches'}
                    {social.platform === 'TikTok' && 'Watch our trending hair care videos'}
                    {social.platform === 'Thread' && 'Join our hair care conversations'}
                  </p>
                </motion.a>
              ))}
            </div>
            
            <div className="text-center mt-8">
              <p className="text-gray-600 mb-4">Use our hashtag to be featured!</p>
              <div className="inline-block bg-white px-6 py-3 rounded-full shadow">
                <span className="text-primary-600 font-bold text-lg">#ArikeHairLine</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Values Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-center mb-8">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Quality First',
                description: 'We source only the highest quality products that meet professional standards.',
                icon: '⭐'
              },
              {
                title: 'Customer Focus',
                description: 'Your satisfaction is our top priority. We listen and adapt to your needs.',
                icon: '❤️'
              },
              {
                title: 'Innovation',
                description: 'We stay ahead of trends to bring you the latest in hair care technology.',
                icon: '💡'
              }
            ].map((value, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg text-center">
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Call to Action - Social icons REMOVED from here */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white rounded-2xl p-8 md:p-12 text-center"
        >
          <h2 className="text-3xl font-bold mb-4">Join Our Community</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Become part of a growing community of hair professionals who trust ArikeHairLine
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/shop"
              className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
            >
              Shop Our Products
            </a>
            <a
              href="/contact"
              className="bg-transparent border-2 border-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary-600 transition-all duration-300 transform hover:scale-105"
            >
              Contact Us
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;