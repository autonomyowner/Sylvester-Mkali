'use client';

import { motion } from 'framer-motion';
import { Star, Quote, TrendingUp, Award, Clock, Target, Check, ArrowRight } from 'lucide-react';
import { Testimonial } from '@/types';
import Image from 'next/image';

const TestimonialsSection = () => {
  const testimonials: Testimonial[] = [
    {
      id: '1',
      name: 'Sarah Johnson',
      role: 'Elite Transformation Client',
      content: 'Sylvester\'s elite coaching completely transformed my life. In just 6 months, I lost 45 pounds and gained incredible strength. His personalized approach and elite methodologies are unmatched. Worth every penny of the investment!',
      image: '/496321635_18365914729132131_4730548686639230997_n.jpg',
      rating: 5,
      transformation: {
        before: '/491354549_18363871498132131_6462738606653655782_n.jpg',
        after: '/495650310_18365914720132131_8843136984027728090_n.jpg',
        story: 'Lost 45 pounds in 6 months, gained 15 pounds of muscle, and completely transformed my lifestyle.'
      }
    },
    {
      id: '2',
      name: 'Michael Chen',
      role: 'Elite Athlete',
      content: 'As a competitive athlete, I needed elite-level coaching. Sylvester\'s advanced training protocols and nutrition strategies took my performance to the next level. My strength and endurance have never been better.',
      image: '/491416961_18363871486132131_2436791683570606731_n.jpg',
      rating: 5,
      transformation: {
        before: '/1.jpg',
        after: '/2.jpg',
        story: 'Increased bench press by 80 pounds, improved sprint speed by 15%, and achieved elite athlete status.'
      }
    },
    {
      id: '3',
      name: 'Emma Rodriguez',
      role: 'Elite Transformation Success',
      content: 'Sylvester\'s elite nutrition mastery program changed everything. I learned how to fuel my body properly, and the results were incredible. His elite approach to nutrition is revolutionary.',
      image: '/4.jpg',
      rating: 5,
      transformation: {
        before: '/3.jpg',
        after: '/1.jpg',
        story: 'Lost 30 pounds, improved energy levels by 200%, and developed sustainable healthy habits for life.'
      }
    }
  ];

  const stats = [
    { number: '500+', label: 'Elite Transformations', icon: Award },
    { number: '30K+', label: 'Instagram Followers', icon: TrendingUp },
    { number: '98%', label: 'Success Rate', icon: Target },
    { number: '10+', label: 'Years Elite Experience', icon: Clock }
  ];

  return (
    <section className="section-padding bg-gradient-to-br from-black via-gray-900 to-black relative overflow-hidden">
      {/* Premium Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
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
            <Award size={20} />
            <span>Elite Transformation Results</span>
          </motion.div>
          
          <h2 className="text-5xl md:text-6xl font-black mb-8 text-white">
            Elite{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500">
              Transformations
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Real results from real clients who have transformed their lives with Sylvester&apos;s elite coaching methodologies.
          </p>
        </motion.div>

        {/* Premium Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-2xl">
                <stat.icon size={24} className="text-black" />
              </div>
              <div className="text-3xl font-black text-white mb-2">{stat.number}</div>
              <div className="text-gray-300 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Premium Testimonials Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + index * 0.2 }}
              className="bg-gradient-to-br from-gray-800 via-gray-900 to-black rounded-3xl p-8 border border-gray-700 shadow-2xl"
            >
              {/* Premium Rating */}
              <div className="flex items-center space-x-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={18} className="text-yellow-400 fill-current" />
                ))}
              </div>

              {/* Premium Quote */}
              <div className="relative mb-8">
                <Quote size={40} className="text-yellow-400 mb-4" />
                <p className="text-gray-300 leading-relaxed text-lg">{testimonial.content}</p>
              </div>

              {/* Premium Transformation */}
              {testimonial.transformation && (
                <div className="mb-8">
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="relative">
                      <Image
                        src={testimonial.transformation.before}
                        alt="Before transformation"
                        width={200}
                        height={200}
                        className="w-full h-32 object-cover rounded-xl"
                      />
                      <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-bold">
                        BEFORE
                      </div>
                    </div>
                    <div className="relative">
                      <Image
                        src={testimonial.transformation.after}
                        alt="After transformation"
                        width={200}
                        height={200}
                        className="w-full h-32 object-cover rounded-xl"
                      />
                      <div className="absolute top-2 left-2 bg-green-500 text-white px-2 py-1 rounded text-xs font-bold">
                        AFTER
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-gray-400 leading-relaxed">{testimonial.transformation.story}</p>
                </div>
              )}

              {/* Premium Client Info */}
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    width={60}
                    height={60}
                    className="w-15 h-15 rounded-full object-cover border-2 border-yellow-400"
                  />
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center">
                    <Check size={12} className="text-white" />
                  </div>
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg">{testimonial.name}</h4>
                  <p className="text-yellow-400 font-medium">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Premium CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-3xl p-12 border border-gray-700">
            <h3 className="text-4xl font-black text-white mb-6">
              Ready for Your Elite Transformation?
            </h3>
            <p className="text-gray-300 mb-8 text-xl leading-relaxed">
              Join the elite community of high-achievers who have transformed their lives with Sylvester&apos;s proven methodologies.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group relative overflow-hidden bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold py-4 px-8 rounded-xl text-lg hover:from-yellow-300 hover:to-orange-400 transition-all duration-300 shadow-2xl"
              >
                <span className="relative z-10 flex items-center justify-center space-x-2">
                  <span>Start Your Elite Journey</span>
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-300 to-orange-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group relative overflow-hidden bg-white/10 backdrop-blur-sm text-white border-2 border-white/30 font-bold py-4 px-8 rounded-xl text-lg hover:bg-white/20 transition-all duration-300"
              >
                <span className="relative z-10 flex items-center justify-center space-x-2">
                  <span>View More Elite Results</span>
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection; 