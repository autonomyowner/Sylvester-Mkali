'use client';
import { motion } from 'framer-motion';
import Navigation from '@/components/layout/Navigation';
import Footer from '@/components/layout/Footer';
import { Star, Calendar, TrendingUp, Heart } from 'lucide-react';
import { Transformation } from '@/types';

export default function TransformationsPage() {
  const transformations: Transformation[] = [
    {
      id: '1',
      clientName: 'Sarah Johnson',
      beforeImage: '/transformations/sarah-before.jpg',
      afterImage: '/transformations/sarah-after.jpg',
      story: 'Sarah came to me feeling lost and lacking confidence. After 6 months of dedicated work, she lost 45 pounds and gained incredible strength. But more importantly, she found her confidence and became an inspiration to her family.',
      duration: '6 months',
      results: [
        'Lost 45 pounds',
        'Gained strength and confidence',
        'Improved energy levels',
        'Better relationship with food'
      ],
      testimonial: 'Sylvester completely transformed my life! His personalized approach and constant support helped me lose 45 pounds and gain confidence I never thought possible. The nutrition guidance was a game-changer.'
    },
    {
      id: '2',
      clientName: 'Mike Rodriguez',
      beforeImage: '/transformations/mike-before.jpg',
      afterImage: '/transformations/mike-after.jpg',
      story: 'Mike was always the "skinny guy" and struggled to build muscle. Through our strength training program and nutrition coaching, he gained 20 pounds of lean muscle and completely changed his physique.',
      duration: '8 months',
      results: [
        'Gained 20 pounds of muscle',
        'Improved strength significantly',
        'Better posture and confidence',
        'Developed healthy eating habits'
      ],
      testimonial: 'As someone who was always skinny, I never thought I could build muscle. Sylvester\'s training program and nutrition plan helped me gain 20 pounds of lean muscle in just 8 months.'
    },
    {
      id: '3',
      clientName: 'Jennifer Chen',
      beforeImage: '/transformations/jennifer-before.jpg',
      afterImage: '/transformations/jennifer-after.jpg',
      story: 'Jennifer went from never running to completing her first marathon in under 4 hours. Her journey shows that with the right guidance, anyone can achieve their fitness goals.',
      duration: '12 months',
      results: [
        'Completed first marathon',
        'Improved cardiovascular fitness',
        'Lost 15 pounds',
        'Developed mental toughness'
      ],
      testimonial: 'Sylvester helped me go from couch to marathon! His running program was perfectly tailored to my fitness level and his encouragement kept me motivated through every training session.'
    },
    {
      id: '4',
      clientName: 'David Thompson',
      beforeImage: '/transformations/david-before.jpg',
      afterImage: '/transformations/david-after.jpg',
      story: 'After being diagnosed with prediabetes, David was scared about his health. Through our nutrition and fitness program, he reversed his symptoms and got his health back on track.',
      duration: '4 months',
      results: [
        'Reversed prediabetes symptoms',
        'Lost 30 pounds',
        'Improved blood markers',
        'Increased energy levels'
      ],
      testimonial: 'After being diagnosed with prediabetes, I was scared. Sylvester\'s nutrition coaching and fitness program helped me reverse my symptoms and get my health back on track.'
    },
    {
      id: '5',
      clientName: 'Lisa Park',
      beforeImage: '/transformations/lisa-before.jpg',
      afterImage: '/transformations/lisa-after.jpg',
      story: 'Lisa struggled with post-pregnancy weight and confidence. Through our postpartum fitness program, she regained her strength and confidence, feeling better than before pregnancy.',
      duration: '10 months',
      results: [
        'Regained pre-pregnancy fitness',
        'Improved core strength',
        'Better mental health',
        'Increased confidence'
      ],
      testimonial: 'After having my second child, I felt lost in my own body. Sylvester\'s postpartum fitness program helped me regain my strength and confidence. I feel better now than before pregnancy!'
    },
    {
      id: '6',
      clientName: 'Robert Williams',
      beforeImage: '/transformations/robert-before.jpg',
      afterImage: '/transformations/robert-after.jpg',
      story: 'Robert suffered from chronic back pain that was ruining his life. Through corrective exercise and proper form coaching, he eliminated his pain and got back to doing the activities he loves.',
      duration: '6 months',
      results: [
        'Eliminated chronic back pain',
        'Improved posture',
        'Increased mobility',
        'Returned to active lifestyle'
      ],
      testimonial: 'Chronic back pain was ruining my life. Sylvester\'s corrective exercise program and proper form coaching eliminated my pain and got me back to doing the activities I love.'
    }
  ];

  const stats = [
    { number: '500+', label: 'Transformations Completed' },
    { number: '1000+', label: 'Pounds Lost Combined' },
    { number: '4.9/5', label: 'Average Client Rating' },
    { number: '95%', label: 'Success Rate' }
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
              Real Transformations, Real Results
            </h1>
            <p className="text-xl md:text-2xl text-gray-100 max-w-3xl mx-auto">
              See how my clients have transformed their lives through personalized coaching, 
              dedication, and proven methods that work.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Transformations Grid */}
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
              Client Success Stories
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Every transformation represents a unique journey of dedication, hard work, and life-changing results.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {transformations.map((transformation, index) => (
              <motion.div
                key={transformation.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden card-hover"
              >
                {/* Before/After Images */}
                <div className="grid grid-cols-2 gap-4 p-6">
                  <div className="text-center">
                    <div className="aspect-square bg-gradient-to-br from-gray-300 to-gray-400 rounded-lg flex items-center justify-center mb-2">
                      <span className="text-gray-600 font-semibold">Before</span>
                    </div>
                    <p className="text-sm text-gray-500">Before</p>
                  </div>
                  <div className="text-center">
                    <div className="aspect-square bg-gradient-to-br from-green-300 to-green-400 rounded-lg flex items-center justify-center mb-2">
                      <span className="text-green-700 font-semibold">After</span>
                    </div>
                    <p className="text-sm text-gray-500">After</p>
                  </div>
                </div>

                {/* Client Info */}
                <div className="px-6 pb-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-gray-900">{transformation.clientName}</h3>
                    <div className="flex items-center space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={16} className="text-yellow-400 fill-current" />
                      ))}
                    </div>
                  </div>

                  {/* Duration */}
                  <div className="flex items-center space-x-2 mb-4 text-sm text-gray-600">
                    <Calendar size={16} />
                    <span>{transformation.duration}</span>
                  </div>

                  {/* Story */}
                  <p className="text-gray-700 mb-6 leading-relaxed">
                    {transformation.story}
                  </p>

                  {/* Results */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Key Results:</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {transformation.results.map((result, resultIndex) => (
                        <div key={resultIndex} className="flex items-center space-x-2">
                          <TrendingUp size={14} className="text-green-500" />
                          <span className="text-sm text-gray-700">{result}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Testimonial */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-start space-x-2">
                      <Heart size={16} className="text-red-500 mt-1 flex-shrink-0" />
                      <p className="text-sm text-gray-700 italic">
                        &quot;{transformation.testimonial}&quot;
                      </p>
                    </div>
                  </div>
                </div>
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
              Join hundreds of successful clients who have transformed their lives through personalized coaching and proven methods.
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