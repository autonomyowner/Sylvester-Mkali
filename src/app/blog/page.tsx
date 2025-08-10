'use client';
import { motion } from 'framer-motion';
import Navigation from '@/components/layout/Navigation';
import Footer from '@/components/layout/Footer';
import { Calendar, Clock, User, ArrowRight } from 'lucide-react';
import { BlogPost } from '@/types';

export default function BlogPage() {
  const blogPosts: BlogPost[] = [
    {
      id: '1',
      title: '5 Essential Exercises for Building Strength at Home',
      excerpt: 'Learn the most effective bodyweight exercises that will help you build strength and muscle without any equipment.',
      content: 'Building strength at home doesn\'t require expensive equipment or a gym membership. With the right exercises and proper form, you can achieve incredible results...',
      author: 'Sylvester Mkali',
      publishedAt: '2024-01-15',
      image: '/blog/strength-exercises.jpg',
      tags: ['Strength Training', 'Home Workouts', 'Fitness Tips'],
      slug: 'essential-exercises-strength-home'
    },
    {
      id: '2',
      title: 'The Complete Guide to Meal Prep for Busy Professionals',
      excerpt: 'Discover how to prepare healthy, delicious meals in advance to stay on track with your nutrition goals.',
      content: 'Meal prep is the secret weapon of successful fitness enthusiasts. It saves time, money, and ensures you always have healthy options available...',
      author: 'Sylvester Mkali',
      publishedAt: '2024-01-10',
      image: '/blog/meal-prep-guide.jpg',
      tags: ['Nutrition', 'Meal Prep', 'Healthy Eating'],
      slug: 'complete-guide-meal-prep'
    },
    {
      id: '3',
      title: 'How to Stay Motivated When Progress Feels Slow',
      excerpt: 'Practical strategies to maintain motivation and consistency when your fitness journey hits a plateau.',
      content: 'Every fitness journey has ups and downs. The key to long-term success isn\'t avoiding plateaus, but learning how to push through them...',
      author: 'Sylvester Mkali',
      publishedAt: '2024-01-05',
      image: '/blog/stay-motivated.jpg',
      tags: ['Motivation', 'Mindset', 'Fitness Psychology'],
      slug: 'stay-motivated-progress-slow'
    },
    {
      id: '4',
      title: 'The Truth About Protein: How Much Do You Really Need?',
      excerpt: 'Debunking common myths about protein intake and learning the science behind optimal protein consumption.',
      content: 'Protein is essential for muscle building and recovery, but there\'s a lot of confusion about how much you actually need...',
      author: 'Sylvester Mkali',
      publishedAt: '2024-01-01',
      image: '/blog/protein-truth.jpg',
      tags: ['Nutrition', 'Protein', 'Muscle Building'],
      slug: 'truth-about-protein-intake'
    },
    {
      id: '5',
      title: 'Post-Workout Recovery: What You Need to Know',
      excerpt: 'Essential recovery strategies to maximize your workout results and prevent injury.',
      content: 'Your workout doesn\'t end when you finish your last rep. Proper recovery is crucial for seeing results and staying injury-free...',
      author: 'Sylvester Mkali',
      publishedAt: '2023-12-28',
      image: '/blog/post-workout-recovery.jpg',
      tags: ['Recovery', 'Injury Prevention', 'Fitness Tips'],
      slug: 'post-workout-recovery-guide'
    },
    {
      id: '6',
      title: 'Cardio vs. Strength Training: Which Should You Prioritize?',
      excerpt: 'Understanding the benefits of both cardio and strength training to create the perfect workout balance.',
      content: 'The cardio vs. strength training debate has been ongoing for years. The truth is, both are important for different reasons...',
      author: 'Sylvester Mkali',
      publishedAt: '2023-12-20',
      image: '/blog/cardio-vs-strength.jpg',
      tags: ['Cardio', 'Strength Training', 'Workout Planning'],
      slug: 'cardio-vs-strength-training-prioritize'
    }
  ];



  const featuredPost = blogPosts[0];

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
              Fitness & Wellness Blog
            </h1>
            <p className="text-xl md:text-2xl text-gray-100 max-w-3xl mx-auto">
              Expert advice, practical tips, and science-backed strategies to help you achieve your fitness goals and live a healthier life.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">Featured Article</h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-gray-50 rounded-2xl overflow-hidden shadow-lg"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="aspect-video bg-gradient-to-br from-blue-600 to-green-600 flex items-center justify-center">
                <div className="text-white text-center">
                  <h3 className="text-2xl font-bold mb-4">Featured Image</h3>
                  <p className="text-lg">Strength Training</p>
                </div>
              </div>
              <div className="p-8">
                <div className="flex items-center space-x-4 mb-4">
                  <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    Featured
                  </span>
                  <div className="flex items-center space-x-2 text-gray-600">
                    <Calendar size={16} />
                    <span className="text-sm">{new Date(featuredPost.publishedAt).toLocaleDateString()}</span>
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">{featuredPost.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{featuredPost.excerpt}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <User size={16} className="text-gray-500" />
                    <span className="text-sm text-gray-600">{featuredPost.author}</span>
                  </div>
                  <a href={`/blog/${featuredPost.slug}`} className="btn-primary">
                    Read More
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Blog Posts Grid */}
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
              Latest Articles
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Stay updated with the latest fitness trends, nutrition advice, and wellness tips.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.slice(1).map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl shadow-lg overflow-hidden card-hover"
              >
                {/* Post Image */}
                <div className="aspect-video bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center">
                  <div className="text-center text-gray-600">
                    <h4 className="font-semibold mb-2">Blog Image</h4>
                    <p className="text-sm">{post.tags[0]}</p>
                  </div>
                </div>

                {/* Post Content */}
                <div className="p-6">
                  {/* Meta Info */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <Calendar size={14} />
                      <span>{new Date(post.publishedAt).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <Clock size={14} />
                      <span>5 min read</span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold mb-3 text-gray-900 line-clamp-2">
                    {post.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-gray-600 mb-4 leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {post.tags.slice(0, 2).map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Author & CTA */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <User size={14} className="text-gray-500" />
                      <span className="text-sm text-gray-600">{post.author}</span>
                    </div>
                    <a
                      href={`/blog/${post.slug}`}
                      className="flex items-center space-x-1 text-blue-600 hover:text-blue-700 font-medium text-sm"
                    >
                      <span>Read More</span>
                      <ArrowRight size={14} />
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Load More Button */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <button className="btn-secondary text-lg px-8 py-4">
              Load More Articles
            </button>
          </motion.div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="section-padding bg-gradient-to-br from-blue-600 to-green-600 text-white">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Get Weekly Fitness Tips
            </h2>
            <p className="text-xl text-gray-100 mb-8 max-w-2xl mx-auto">
              Subscribe to my newsletter and receive exclusive fitness tips, workout plans, and nutrition advice delivered to your inbox every week.
            </p>
            <div className="max-w-md mx-auto">
              <div className="flex space-x-4">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
                />
                <button className="btn-primary px-6 py-3">
                  Subscribe
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
} 