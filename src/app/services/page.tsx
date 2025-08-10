'use client';
import { motion } from 'framer-motion';
import Navigation from '@/components/layout/Navigation';
import Footer from '@/components/layout/Footer';
import { Check, Star, Users, Target, Zap, Heart, Award } from 'lucide-react';
import { Service } from '@/types';

export default function ServicesPage() {
  const services: Service[] = [
    {
      id: '1',
      title: '1-on-1 Personal Training',
      description: 'Personalized fitness coaching tailored to your specific goals, schedule, and fitness level. Perfect for those who want individual attention and custom programming.',
      price: 150,
      duration: 'per session',
      features: [
        'Custom workout plans designed for your goals',
        'Nutrition guidance and meal planning',
        'Progress tracking and regular assessments',
        '24/7 support via messaging',
        'Video form analysis and corrections',
        'Weekly check-ins and adjustments',
        'Access to exclusive workout library',
        'Lifestyle coaching and habit building'
      ],
      image: '/services/personal-training.jpg',
      popular: true
    },
    {
      id: '2',
      title: 'Group Fitness Classes',
      description: 'High-energy group sessions designed to build strength, endurance, and community. Great for motivation and social fitness experience.',
      price: 25,
      duration: 'per class',
      features: [
        '45-60 minute high-intensity sessions',
        'All fitness levels welcome',
        'Motivating group atmosphere',
        'All equipment provided',
        'Progress tracking included',
        'Social community support',
        'Variety of class types',
        'Flexible scheduling options'
      ],
      image: '/services/group-classes.jpg'
    },
    {
      id: '3',
      title: 'Online Coaching Program',
      description: 'Comprehensive online fitness and nutrition program with ongoing support. Perfect for busy professionals who want flexibility.',
      price: 97,
      duration: 'per month',
      features: [
        'Custom meal plans and nutrition guidance',
        'Extensive workout library access',
        'Weekly coaching calls',
        'Progress photo tracking',
        'Community support group',
        'Mobile app access',
        'Monthly goal setting sessions',
        'Unlimited messaging support'
      ],
      image: '/services/online-coaching.jpg'
    },
    {
      id: '4',
      title: 'Nutrition Consultation',
      description: 'Expert nutrition guidance to fuel your fitness journey and achieve optimal results. Science-based approach to healthy eating.',
      price: 75,
      duration: 'per session',
      features: [
        'Personalized meal plans',
        'Macro and calorie calculations',
        'Supplement guidance and recommendations',
        'Food diary review and analysis',
        'Recipe suggestions and meal prep tips',
        'Lifestyle coaching integration',
        'Follow-up support',
        'Educational resources included'
      ],
      image: '/services/nutrition.jpg'
    }
  ];

  const benefits = [
    {
      icon: Target,
      title: 'Goal-Oriented',
      description: 'Every program is designed around your specific fitness goals and timeline.'
    },
    {
      icon: Heart,
      title: 'Sustainable Results',
      description: 'Focus on building lasting habits rather than quick fixes.'
    },
    {
      icon: Users,
      title: 'Community Support',
      description: 'Join a supportive community of like-minded individuals.'
    },
    {
      icon: Award,
      title: 'Expert Guidance',
      description: '10+ years of experience with proven results.'
    }
  ];

  return (
    <main className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-blue-600 to-green-600 text-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Choose Your Path to Success
            </h1>
            <p className="text-xl md:text-2xl text-gray-100 max-w-3xl mx-auto">
              From personalized one-on-one coaching to group classes and online programs, 
              find the perfect fit for your fitness journey and lifestyle.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`bg-white rounded-2xl shadow-lg overflow-hidden card-hover ${
                  service.popular ? 'ring-2 ring-blue-500' : ''
                }`}
              >
                {service.popular && (
                  <div className="bg-blue-500 text-white px-4 py-2 text-center font-semibold">
                    Most Popular
                  </div>
                )}

                {/* Service Header */}
                <div className="p-8">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-green-600 rounded-lg flex items-center justify-center">
                      {index === 0 && <Users size={32} className="text-white" />}
                      {index === 1 && <Target size={32} className="text-white" />}
                      {index === 2 && <Zap size={32} className="text-white" />}
                      {index === 3 && <Star size={32} className="text-white" />}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">{service.title}</h3>
                      <p className="text-gray-600">{service.description}</p>
                    </div>
                  </div>

                  {/* Pricing */}
                  <div className="mb-6">
                    <div className="flex items-baseline space-x-2">
                      <span className="text-4xl font-bold text-blue-600">${service.price}</span>
                      <span className="text-gray-500">{service.duration}</span>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="space-y-3 mb-8">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-start space-x-3">
                        <Check size={16} className="text-green-500 mt-1 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA */}
                  <div className="space-y-3">
                    <a
                      href={`/contact?service=${encodeURIComponent(service.title)}`}
                      className="btn-primary w-full text-center block"
                    >
                      Get Started
                    </a>
                    <a
                      href={`/services/${service.id}`}
                      className="btn-secondary w-full text-center block"
                    >
                      Learn More
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Why Choose My Services?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Every program is designed with your success in mind, combining proven methods with personalized attention.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <benefit.icon size={32} className="text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{benefit.title}</h3>
                <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-br from-blue-600 to-green-600 text-white">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Start Your Transformation?
            </h2>
            <p className="text-xl text-gray-100 mb-8 max-w-2xl mx-auto">
              Book a free consultation to discuss your goals and find the perfect program for your fitness journey.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact" className="btn-primary text-lg px-8 py-4">
                Book Free Consultation
              </a>
              <a href="/about" className="btn-secondary text-lg px-8 py-4">
                Learn More About Me
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
} 