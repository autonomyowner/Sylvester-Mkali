'use client';
import { motion } from 'framer-motion';
import Navigation from '@/components/layout/Navigation';
import Footer from '@/components/layout/Footer';
import { Award, Users, Target, Heart, Instagram, Mail, Phone } from 'lucide-react';

export default function AboutPage() {
  const credentials = [
    { title: 'Certified Personal Trainer', organization: 'NASM', year: '2018' },
    { title: 'Nutrition Specialist', organization: 'Precision Nutrition', year: '2019' },
    { title: 'Corrective Exercise Specialist', organization: 'NASM', year: '2020' },
    { title: 'Sports Performance Coach', organization: 'ISSA', year: '2021' },
  ];

  const achievements = [
    { number: '500+', label: 'Clients Transformed' },
    { number: '30K+', label: 'Instagram Followers' },
    { number: '10+', label: 'Years Experience' },
    { number: '4.9/5', label: 'Average Rating' },
  ];

  const values = [
    {
      icon: Heart,
      title: 'Compassionate Coaching',
      description: 'I believe in meeting you where you are and supporting your journey with empathy and understanding.'
    },
    {
      icon: Target,
      title: 'Results-Driven',
      description: 'Every program is designed to deliver measurable results while building sustainable habits.'
    },
    {
      icon: Users,
      title: 'Community Focused',
      description: 'Building a supportive community where everyone can achieve their fitness goals together.'
    },
    {
      icon: Award,
      title: 'Continuous Learning',
      description: 'Staying current with the latest fitness science to provide you with the best guidance.'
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
              Meet Sylvester Mkali
            </h1>
            <p className="text-xl md:text-2xl text-gray-100 max-w-3xl mx-auto">
              Fitness coach, wellness expert, and your partner in achieving the healthiest version of yourself.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                My Story
              </h2>
              <div className="space-y-6 text-gray-700 leading-relaxed">
                <p>
                  My journey in fitness began over a decade ago when I discovered the transformative power of movement and proper nutrition. What started as a personal quest to improve my own health has evolved into a mission to help others achieve their fitness goals.
                </p>
                <p>
                  After struggling with my own fitness challenges, I became passionate about understanding the science behind effective training and nutrition. This led me to pursue multiple certifications and dedicate myself to continuous learning in the field of health and wellness.
                </p>
                <p>
                  Today, I&apos;ve helped hundreds of clients transform their lives through personalized coaching, whether they&apos;re looking to lose weight, build muscle, improve their health markers, or simply feel more confident in their own skin.
                </p>
                <p>
                  My approach combines evidence-based training methods with compassionate coaching, recognizing that every person&apos;s journey is unique. I believe that sustainable change comes from building healthy habits that fit your lifestyle, not from quick fixes or extreme measures.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl flex items-center justify-center">
                <div className="text-center text-white">
                  <div className="w-40 h-40 bg-gradient-to-br from-blue-600 to-green-600 rounded-full mx-auto mb-6 flex items-center justify-center">
                    <span className="text-6xl font-bold">SM</span>
                  </div>
                  <h3 className="text-2xl font-semibold mb-2">Sylvester Mkali</h3>
                  <p className="text-gray-300 mb-4">Fitness Coach & Wellness Expert</p>
                  <div className="flex justify-center space-x-4">
                    <a href="https://instagram.com/sylvestermkali" className="text-pink-400 hover:text-pink-300">
                      <Instagram size={24} />
                    </a>
                    <a href="mailto:hello@fixandflexwellness.com" className="text-blue-400 hover:text-blue-300">
                      <Mail size={24} />
                    </a>
                    <a href="tel:+15551234567" className="text-green-400 hover:text-green-300">
                      <Phone size={24} />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Credentials Section */}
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
              Credentials & Certifications
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              I&apos;m committed to staying current with the latest fitness science and best practices through ongoing education and certifications.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {credentials.map((credential, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl p-6 shadow-lg text-center"
              >
                <Award className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <h3 className="font-semibold text-lg mb-2">{credential.title}</h3>
                <p className="text-gray-600 mb-1">{credential.organization}</p>
                <p className="text-sm text-gray-500">{credential.year}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Impact & Achievements
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The numbers tell a story of transformation, community, and commitment to helping others achieve their goals.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">
                  {achievement.number}
                </div>
                <div className="text-gray-600 font-medium">
                  {achievement.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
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
              My Values & Approach
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              These core principles guide every interaction and program I create for my clients.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon size={32} className="text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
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
              Let&apos;s work together to achieve your fitness goals and create the healthy, confident lifestyle you deserve.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact" className="btn-primary text-lg px-8 py-4">
                Book Your Free Consultation
              </a>
              <a href="/services" className="btn-secondary text-lg px-8 py-4">
                View My Services
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
} 