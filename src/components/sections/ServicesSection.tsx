'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Check, Star, Users, Target, Zap, Crown, Diamond, Award, Clock, Globe, ArrowRight } from 'lucide-react';
import { Service } from '@/types';
import Image from 'next/image';

const ServicesSection = () => {
  const services: Service[] = [
    {
      id: '1',
      title: 'Elite 1-on-1 Coaching',
      description: 'Premium personalized fitness coaching with exclusive access to Sylvester\'s proven transformation methodologies and 24/7 elite support.',
      price: 500,
      duration: 'per session',
      features: [
        'Custom elite workout programs',
        'Advanced nutrition strategies',
        'Real-time progress tracking',
        '24/7 VIP support access',
        'Video form analysis',
        'Weekly elite check-ins',
        'Exclusive transformation methods',
        'Priority consultation scheduling'
      ],
      image: '/services/personal-training.jpg',
      popular: true,
      badge: 'Most Elite'
    },
    {
      id: '2',
      title: 'Elite Group Masterclass',
      description: 'High-intensity group sessions designed for elite athletes and serious fitness enthusiasts seeking maximum results.',
      price: 150,
      duration: 'per session',
      features: [
        '90-minute elite sessions',
        'Advanced athlete programming',
        'Elite performance atmosphere',
        'Premium equipment access',
        'Progress tracking dashboard',
        'Elite community access',
        'Exclusive workout techniques',
        'Post-session nutrition guidance'
      ],
      image: '/services/group-classes.jpg',
      badge: 'Elite Performance'
    },
    {
      id: '3',
      title: 'Elite Online Transformation',
      description: 'Comprehensive online fitness and nutrition program with exclusive access to Sylvester\'s transformation library.',
      price: 297,
      duration: 'per month',
      features: [
        'Custom elite meal plans',
        'Exclusive workout library',
        'Weekly elite coaching calls',
        'Progress photo analysis',
        'Elite community support',
        'Mobile app access',
        'Exclusive transformation content',
        'Monthly elite assessments'
      ],
      image: '/services/online-coaching.jpg',
      badge: 'Elite Digital'
    },
    {
      id: '4',
      title: 'Elite Nutrition Mastery',
      description: 'Expert nutrition guidance from Sylvester\'s elite nutrition protocols for maximum performance and transformation.',
      price: 250,
      duration: 'per session',
      features: [
        'Elite personalized meal plans',
        'Advanced macro calculations',
        'Premium supplement guidance',
        'Food diary elite review',
        'Exclusive recipe database',
        'Lifestyle optimization coaching',
        'Elite nutrition strategies',
        'Performance meal timing'
      ],
      image: '/services/nutrition.jpg',
      badge: 'Elite Nutrition'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8
      }
    }
  };

  return (
    <section className="section-padding bg-gradient-to-br from-gray-900 via-black to-gray-900 relative overflow-hidden">
      {/* Premium Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-blue-600 to-green-600 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-green-600 to-blue-600 rounded-full mix-blend-multiply filter blur-3xl animate-pulse animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-96 h-96 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full mix-blend-multiply filter blur-3xl animate-pulse animation-delay-4000"></div>
      </div>

      <div className="container-custom relative z-10">
        {/* Premium Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-6 py-3 rounded-full text-sm font-bold mb-8"
          >
            <Crown size={20} />
            <span>Elite Transformation Programs</span>
          </motion.div>
          
          <h2 className="text-5xl md:text-6xl font-black mb-8 text-white">
            Choose Your{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500">
              Elite Path
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            From exclusive one-on-one elite coaching to premium group masterclasses and comprehensive online transformation programs, 
            discover the perfect elite fit for your ultimate fitness journey.
          </p>
        </motion.div>

        {/* Premium Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              variants={cardVariants}
              className={`relative bg-gradient-to-br from-gray-800 via-gray-900 to-black rounded-3xl shadow-2xl overflow-hidden card-hover border border-gray-700 ${
                service.popular ? 'ring-2 ring-yellow-400 scale-105' : ''
              }`}
            >
              {service.badge && (
                <div className="absolute top-6 right-6 bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-4 py-2 rounded-full text-sm font-bold z-10">
                  {service.badge}
                </div>
              )}

              {/* Premium Service Image */}
              <div className="h-48 bg-gradient-to-br from-blue-600 via-purple-600 to-green-600 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-black/20 to-transparent"></div>
                <div className="text-white text-center relative z-10">
                  <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-4 shadow-2xl">
                    {index === 0 && <Crown size={28} />}
                    {index === 1 && <Target size={28} />}
                    {index === 2 && <Zap size={28} />}
                    {index === 3 && <Award size={28} />}
                  </div>
                  <h3 className="text-xl font-black">{service.title}</h3>
                </div>
              </div>

              {/* Premium Service Content */}
              <div className="p-8">
                <p className="text-gray-300 mb-6 leading-relaxed">{service.description}</p>
                
                {/* Premium Pricing */}
                <div className="mb-8">
                  <div className="flex items-baseline space-x-2">
                    <span className="text-4xl font-black text-yellow-400">${service.price}</span>
                    <span className="text-gray-400 font-medium">{service.duration}</span>
                  </div>
                  {service.popular && (
                    <div className="mt-2 text-sm text-yellow-400 font-semibold">
                      ⭐ Most Popular Choice
                    </div>
                  )}
                </div>

                {/* Premium Features */}
                <ul className="space-y-4 mb-8">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start space-x-3">
                      <div className="w-5 h-5 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check size={12} className="text-white" />
                      </div>
                      <span className="text-sm text-gray-300 leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Premium CTA Button */}
                <Link
                  href={`/services/${service.id}`}
                  className="group relative overflow-hidden bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold py-4 px-6 rounded-xl text-center block hover:from-yellow-300 hover:to-orange-400 transition-all duration-300 transform hover:scale-105 shadow-2xl"
                >
                  <span className="relative z-10 flex items-center justify-center space-x-2">
                    <span>Start Elite Journey</span>
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-yellow-300 to-orange-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Premium Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-20"
        >
          <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-3xl p-12 border border-gray-700">
            <h3 className="text-3xl font-black text-white mb-6">
              Ready for Your Elite Transformation?
            </h3>
            <p className="text-gray-300 mb-8 text-lg">
              Join the elite community of high-achievers who have transformed their lives with Sylvester&apos;s proven methodologies.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link 
                href="/contact" 
                className="group relative overflow-hidden bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold py-4 px-8 rounded-xl text-lg hover:from-yellow-300 hover:to-orange-400 transition-all duration-300 transform hover:scale-105 shadow-2xl"
              >
                <span className="relative z-10 flex items-center justify-center space-x-2">
                  <span>Book Elite Consultation</span>
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
              <Link 
                href="/transformations" 
                className="group relative overflow-hidden bg-white/10 backdrop-blur-sm text-white border-2 border-white/30 font-bold py-4 px-8 rounded-xl text-lg hover:bg-white/20 transition-all duration-300 transform hover:scale-105"
              >
                <span className="relative z-10 flex items-center justify-center space-x-2">
                  <span>View Elite Results</span>
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection; 