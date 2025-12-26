import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiStar, FiChevronLeft, FiChevronRight, FiQuote } from 'react-icons/fi';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'Professional Hair Stylist',
      content: 'ArikeHairPalace has transformed my salon business. The quality of their products is unmatched, and my clients love the results!',
      rating: 5,
      avatar: '👩‍🦰'
    },
    {
      id: 2,
      name: 'Michael Chen',
      role: 'Salon Owner',
      content: 'Best supplier I\'ve ever worked with. Their equipment is professional-grade and their customer service is exceptional.',
      rating: 5,
      avatar: '👨‍💼'
    },
    {
      id: 3,
      name: 'Jessica Williams',
      role: 'Beauty Influencer',
      content: 'I\'ve tried countless hair products, but nothing compares to the quality from ArikeHairPalace. My followers love my recommendations!',
      rating: 5,
      avatar: '👩‍💼'
    },
    {
      id: 4,
      name: 'David Rodriguez',
      role: 'Barber Shop Owner',
      content: 'The professional equipment I purchased has doubled my shop\'s efficiency. Great investment with amazing ROI.',
      rating: 5,
      avatar: '👨‍✂️'
    }
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  return (
    <section className="py-16 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold mb-4">What Our Customers Say</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Join thousands of satisfied professionals who trust ArikeHairLine for their business needs
          </p>
        </motion.div>

        <div className="relative max-w-5xl mx-auto">
          {/* Testimonial Cards */}
          <div className="relative h-96">
            <AnimatePresence mode="wait">
              {testimonials.map((testimonial, index) => (
                index === currentIndex && (
                  <motion.div
                    key={testimonial.id}
                    initial={{ opacity: 0, x: 100 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    transition={{ duration: 0.5 }}
                    className="absolute inset-0"
                  >
                    <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 h-full">
                      <div className="flex flex-col md:flex-row items-center h-full">
                        {/* Avatar Section */}
                        <div className="md:w-1/3 flex flex-col items-center mb-8 md:mb-0">
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.2 }}
                            className="w-32 h-32 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-full flex items-center justify-center text-6xl mb-6"
                          >
                            {testimonial.avatar}
                          </motion.div>
                          <h3 className="text-2xl font-bold mb-2">{testimonial.name}</h3>
                          <p className="text-gray-600 mb-4">{testimonial.role}</p>
                          <div className="flex items-center space-x-1">
                            {[...Array(testimonial.rating)].map((_, i) => (
                              <FiStar key={i} className="text-yellow-400 fill-yellow-400" />
                            ))}
                          </div>
                        </div>

                        {/* Quote Section */}
                        <div className="md:w-2/3 md:pl-12">
                          <div className="relative">
                            <FiQuote className="text-6xl text-primary-100 mb-6" />
                            <p className="text-2xl md:text-3xl font-light text-gray-800 mb-8 leading-relaxed">
                              "{testimonial.content}"
                            </p>
                            <div className="flex items-center justify-between">
                              <div className="flex space-x-2">
                                {testimonials.map((_, idx) => (
                                  <button
                                    key={idx}
                                    onClick={() => setCurrentIndex(idx)}
                                    className={`w-3 h-3 rounded-full ${
                                      idx === currentIndex
                                        ? 'bg-primary-600'
                                        : 'bg-gray-300'
                                    }`}
                                  />
                                ))}
                              </div>
                              <div className="text-gray-500 text-sm">
                                {currentIndex + 1} / {testimonials.length}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )
              ))}
            </AnimatePresence>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 w-12 h-12 bg-white rounded-full shadow-xl flex items-center justify-center hover:bg-gray-50 transition-colors"
          >
            <FiChevronLeft className="text-2xl text-gray-700" />
          </button>
          
          <button
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 w-12 h-12 bg-white rounded-full shadow-xl flex items-center justify-center hover:bg-gray-50 transition-colors"
          >
            <FiChevronRight className="text-2xl text-gray-700" />
          </button>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16"
        >
          <div className="text-center p-6 bg-white rounded-xl shadow-lg">
            <div className="text-4xl font-bold text-primary-600 mb-2">4.9/5</div>
            <div className="text-gray-600">Average Rating</div>
          </div>
          <div className="text-center p-6 bg-white rounded-xl shadow-lg">
            <div className="text-4xl font-bold text-primary-600 mb-2">10K+</div>
            <div className="text-gray-600">Happy Customers</div>
          </div>
          <div className="text-center p-6 bg-white rounded-xl shadow-lg">
            <div className="text-4xl font-bold text-primary-600 mb-2">98%</div>
            <div className="text-gray-600">Recommend Us</div>
          </div>
          <div className="text-center p-6 bg-white rounded-xl shadow-lg">
            <div className="text-4xl font-bold text-primary-600 mb-2">24/7</div>
            <div className="text-gray-600">Support</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;