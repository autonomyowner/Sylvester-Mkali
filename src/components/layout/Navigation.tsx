'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Instagram, Crown, Star } from 'lucide-react';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Elite Services', href: '/services' },
    { name: 'Transformations', href: '/transformations' },
    { name: 'Elite Blog', href: '/blog' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-black/95 backdrop-blur-md shadow-2xl border-b border-gray-800'
          : 'bg-transparent'
      }`}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-20 lg:h-24">
          {/* Premium Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-300">
                <Crown size={24} className="text-black" />
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center">
                <Star size={8} className="text-white" />
              </div>
            </div>
            <div className="hidden sm:block">
              <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">
                Fix & Flex
              </span>
              <div className="text-xs text-gray-400 font-medium">Elite Wellness</div>
            </div>
          </Link>

          {/* Premium Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-gray-300 hover:text-yellow-400 font-semibold transition-colors duration-300 relative group"
              >
                {item.name}
                <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-yellow-400 to-orange-500 transition-all duration-300 group-hover:w-full"></div>
              </Link>
            ))}
          </div>

          {/* Premium CTA Buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            <Link
              href="https://instagram.com/sylvestermkali"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 text-gray-400 hover:text-yellow-400 transition-colors duration-300 group"
            >
              <div className="relative">
                <Instagram size={20} className="group-hover:scale-110 transition-transform" />
                <div className="absolute -top-1 -right-1 w-2 h-2 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full animate-pulse"></div>
              </div>
            </Link>
            <Link 
              href="/contact" 
              className="group relative overflow-hidden bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold py-3 px-6 rounded-xl hover:from-yellow-300 hover:to-orange-400 transition-all duration-300 transform hover:scale-105 shadow-2xl"
            >
              <span className="relative z-10 flex items-center space-x-2">
                <span>Book Elite Consultation</span>
                <div className="w-2 h-2 bg-black rounded-full animate-pulse"></div>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-300 to-orange-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </Link>
          </div>

          {/* Premium Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-3 text-gray-300 hover:text-yellow-400 transition-colors duration-300 group"
          >
            <div className="relative">
              {isOpen ? <X size={24} className="group-hover:scale-110 transition-transform" /> : <Menu size={24} className="group-hover:scale-110 transition-transform" />}
            </div>
          </button>
        </div>

        {/* Premium Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-black/95 backdrop-blur-md border-t border-gray-800 overflow-hidden"
            >
              <div className="px-6 py-8 space-y-6">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="block text-gray-300 hover:text-yellow-400 font-semibold py-3 transition-colors duration-300 border-b border-gray-800 last:border-b-0"
                  >
                    {item.name}
                  </Link>
                ))}
                <div className="pt-6 border-t border-gray-800">
                  <div className="flex items-center space-x-4 mb-6">
                    <Link
                      href="https://instagram.com/sylvestermkali"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-3 text-gray-300 hover:text-yellow-400 transition-colors duration-300"
                    >
                      <div className="relative">
                        <Instagram size={20} />
                        <div className="absolute -top-1 -right-1 w-2 h-2 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full animate-pulse"></div>
                      </div>
                      <span className="font-semibold">@sylvestermkali</span>
                    </Link>
                  </div>
                  <Link
                    href="/contact"
                    onClick={() => setIsOpen(false)}
                    className="group relative overflow-hidden bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold py-4 px-6 rounded-xl w-full text-center block hover:from-yellow-300 hover:to-orange-400 transition-all duration-300 transform hover:scale-105 shadow-2xl"
                  >
                    <span className="relative z-10 flex items-center justify-center space-x-2">
                      <span>Book Elite Consultation</span>
                      <div className="w-2 h-2 bg-black rounded-full animate-pulse"></div>
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-yellow-300 to-orange-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

export default Navigation; 