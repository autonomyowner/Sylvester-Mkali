'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Instagram, Mail, Phone, MapPin, Crown, Star, Award, TrendingUp } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-black via-gray-900 to-black relative overflow-hidden">
      {/* Premium Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-green-600 to-blue-600 rounded-full mix-blend-multiply filter blur-3xl animate-pulse animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-96 h-96 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full mix-blend-multiply filter blur-3xl animate-pulse animation-delay-4000"></div>
      </div>

      <div className="container-custom relative z-10">
        {/* Premium Main Footer */}
        <div className="py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Premium Brand Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="lg:col-span-2"
            >
              <div className="flex items-center space-x-3 mb-6">
                <div className="relative">
                  <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center shadow-2xl">
                    <Crown size={32} className="text-black" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center">
                    <Star size={12} className="text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">
                    Fix & Flex Elite
                  </h3>
                  <p className="text-gray-400 font-medium">Elite Wellness & Transformation</p>
                </div>
              </div>
              
              <p className="text-gray-300 leading-relaxed mb-8 text-lg">
                Elite fitness coaching and transformation specialist helping high-achievers unlock their ultimate potential through personalized coaching, advanced nutrition strategies, and proven transformation methodologies.
              </p>
              
              <div className="flex items-center space-x-6">
                <Link
                  href="https://instagram.com/sylvestermkali"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative overflow-hidden bg-gradient-to-r from-pink-500 to-purple-600 text-white p-3 rounded-xl hover:from-pink-400 hover:to-purple-500 transition-all duration-300 transform hover:scale-105 shadow-2xl"
                >
                  <Instagram size={20} className="group-hover:scale-110 transition-transform" />
                </Link>
                <Link
                  href="mailto:sylvester@fixandflexwellness.com"
                  className="group relative overflow-hidden bg-gradient-to-r from-blue-500 to-green-600 text-white p-3 rounded-xl hover:from-blue-400 hover:to-green-500 transition-all duration-300 transform hover:scale-105 shadow-2xl"
                >
                  <Mail size={20} className="group-hover:scale-110 transition-transform" />
                </Link>
                <Link
                  href="tel:+1234567890"
                  className="group relative overflow-hidden bg-gradient-to-r from-green-500 to-blue-600 text-white p-3 rounded-xl hover:from-green-400 hover:to-blue-500 transition-all duration-300 transform hover:scale-105 shadow-2xl"
                >
                  <Phone size={20} className="group-hover:scale-110 transition-transform" />
                </Link>
              </div>
            </motion.div>

            {/* Premium Services */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h4 className="text-xl font-black text-white mb-6">Elite Services</h4>
              <ul className="space-y-4">
                <li>
                  <Link href="/services" className="text-gray-300 hover:text-yellow-400 transition-colors duration-300 font-medium">
                    Elite 1-on-1 Coaching
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="text-gray-300 hover:text-yellow-400 transition-colors duration-300 font-medium">
                    Elite Group Masterclass
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="text-gray-300 hover:text-yellow-400 transition-colors duration-300 font-medium">
                    Elite Online Transformation
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="text-gray-300 hover:text-yellow-400 transition-colors duration-300 font-medium">
                    Elite Nutrition Mastery
                  </Link>
                </li>
                <li>
                  <Link href="/transformations" className="text-gray-300 hover:text-yellow-400 transition-colors duration-300 font-medium">
                    Elite Transformations
                  </Link>
                </li>
              </ul>
            </motion.div>

            {/* Premium Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <h4 className="text-xl font-black text-white mb-6">Elite Resources</h4>
              <ul className="space-y-4">
                <li>
                  <Link href="/about" className="text-gray-300 hover:text-yellow-400 transition-colors duration-300 font-medium">
                    About Sylvester
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="text-gray-300 hover:text-yellow-400 transition-colors duration-300 font-medium">
                    Elite Blog
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-gray-300 hover:text-yellow-400 transition-colors duration-300 font-medium">
                    Book Consultation
                  </Link>
                </li>
                <li>
                  <Link href="/free-guide" className="text-gray-300 hover:text-yellow-400 transition-colors duration-300 font-medium">
                    Free Elite Guide
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="text-gray-300 hover:text-yellow-400 transition-colors duration-300 font-medium">
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </motion.div>

            {/* Premium Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
            >
              <h4 className="text-xl font-black text-white mb-6">Elite Contact</h4>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <MapPin size={16} className="text-black" />
                  </div>
                  <div>
                    <p className="text-gray-300 font-medium">Worldwide Elite Coaching</p>
                    <p className="text-gray-400 text-sm">Available Globally</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Phone size={16} className="text-white" />
                  </div>
                  <div>
                    <p className="text-gray-300 font-medium">Elite Consultation</p>
                    <p className="text-gray-400 text-sm">Book Your Session</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Mail size={16} className="text-white" />
                  </div>
                  <div>
                    <p className="text-gray-300 font-medium">Elite Support</p>
                    <p className="text-gray-400 text-sm">sylvester@fixandflexwellness.com</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Premium Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
          className="py-12 border-t border-gray-800"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-2xl">
                <Award size={24} className="text-black" />
              </div>
              <div className="text-2xl font-black text-white mb-2">500+</div>
              <div className="text-gray-400 font-medium">Elite Transformations</div>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-2xl">
                <TrendingUp size={24} className="text-white" />
              </div>
              <div className="text-2xl font-black text-white mb-2">30K+</div>
              <div className="text-gray-400 font-medium">Instagram Followers</div>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-2xl">
                <Star size={24} className="text-white" />
              </div>
              <div className="text-2xl font-black text-white mb-2">98%</div>
              <div className="text-gray-400 font-medium">Success Rate</div>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-2xl">
                <Crown size={24} className="text-white" />
              </div>
              <div className="text-2xl font-black text-white mb-2">10+</div>
              <div className="text-gray-400 font-medium">Years Elite Experience</div>
            </div>
          </div>
        </motion.div>

        {/* Premium Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          viewport={{ once: true }}
          className="py-8 border-t border-gray-800"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
              © {currentYear} Fix & Flex Elite Wellness. All rights reserved. Elite coaching for high-achievers.
            </div>
            <div className="flex items-center space-x-6">
              <Link href="/privacy" className="text-gray-400 hover:text-yellow-400 transition-colors duration-300 text-sm">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-gray-400 hover:text-yellow-400 transition-colors duration-300 text-sm">
                Terms of Service
              </Link>
              <Link href="/contact" className="text-gray-400 hover:text-yellow-400 transition-colors duration-300 text-sm">
                Contact Elite Support
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer; 