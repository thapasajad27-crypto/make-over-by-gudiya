// app/portfolio/page.tsx
"use client";

import { easeOut, motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import {
  FiChevronRight,
  FiStar,
  FiHeart,
  FiZoomIn,
  FiInstagram,
  FiFacebook,
  FiChevronLeft,
  FiChevronRight as FiChevronRightIcon,
  FiX,
} from "react-icons/fi";

export default function Portfolio() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const portfolioItems = [
    {
      id: 1,
      image: "/makeup/makeup1.jpg",
      category: "Bridal Makeup",
      title: "Traditional Bride",
      description: "Complete bridal makeup with traditional jewelry",
      likes: 42,
      tags: ["Bridal", "Traditional", "Full Makeup"],
    },
    {
      id: 2,
      image: "/makeup/makeup2.jpg",
      category: "Party Makeup",
      title: "Evening Glam",
      description: "Glamorous party makeup for special occasions",
      likes: 38,
      tags: ["Party", "Glam", "Evening"],
    },
    {
      id: 3,
      image: "/makeup/makeup3.jpg",
      category: "Engagement Makeup",
      title: "Modern Bride",
      description: "Modern engagement makeup look",
      likes: 56,
      tags: ["Engagement", "Modern", "Natural"],
    },
    {
      id: 4,
      image: "/makeup/makeup4.jpg",
      category: "Facial Care",
      title: "Skin Care Session",
      description: "Professional facial treatment",
      likes: 29,
      tags: ["Facial", "Skincare", "Treatment"],
    },
    {
      id: 5,
      image: "/makeup/makeup5.jpg",
      category: "Bridal Makeup",
      title: "Royal Bride",
      description: "Royal themed bridal makeup",
      likes: 67,
      tags: ["Bridal", "Royal", "Elegant"],
    },
    {
      id: 6,
      image: "/makeup/makeup6.jpg",
      category: "Hair Styling",
      title: "Stylish Updo",
      description: "Professional hair styling for events",
      likes: 34,
      tags: ["Hair", "Styling", "Updo"],
    },
    {
      id: 7,
      image: "/makeup/makeup1.jpg",
      category: "Party Makeup",
      title: "Night Out",
      description: "Perfect makeup for a night out",
      likes: 45,
      tags: ["Party", "Night", "Smokey Eyes"],
    },
    {
      id: 8,
      image: "/makeup/makeup2.jpg",
      category: "Engagement Makeup",
      title: "Simple & Elegant",
      description: "Minimal yet elegant engagement look",
      likes: 51,
      tags: ["Engagement", "Simple", "Elegant"],
    },
    {
      id: 9,
      image: "/makeup/makeup3.jpg",
      category: "Bridal Makeup",
      title: "Contemporary Bride",
      description: "Contemporary bridal makeup style",
      likes: 48,
      tags: ["Bridal", "Contemporary", "Chic"],
    },
  ];

  const testimonials = [
    {
      name: "Priya Sharma",
      service: "Bridal Makeup",
      text: "Absolutely stunning work! Gudiya made me feel so beautiful on my wedding day.",
      image: "/makeup/makeup1.jpg",
    },
    {
      name: "Riya Patel",
      service: "Party Makeup",
      text: "The best makeup artist I've ever worked with. Attention to detail is incredible!",
      image: "/makeup/makeup2.jpg",
    },
  ];

  const handlePrevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage(
        selectedImage > 0 ? selectedImage - 1 : portfolioItems.length - 1
      );
    }
  };

  const handleNextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage(
        selectedImage < portfolioItems.length - 1 ? selectedImage + 1 : 0
      );
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: easeOut,
      },
    },
  };

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-pink-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-purple-900/20">
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgba(236, 72, 153, 0.2) 1px, transparent 0)`,
              backgroundSize: "40px 40px",
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 relative">
          <div className="text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
                Our Portfolio
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-8">
              Browse through our collection of beautiful transformations and
              satisfied clients
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="flex flex-wrap justify-center gap-4">
              {/* <a
                href="#gallery"
                className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-3 rounded-full font-semibold shadow-lg shadow-pink-500/30 hover:shadow-xl hover:shadow-pink-500/40 transition-all duration-300 inline-flex items-center">
                View Gallery
                <FiChevronRight className="ml-2" />
              </a> */}
              <a
                href="/booking"
                className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-3 rounded-full font-semibold shadow-lg shadow-pink-500/30 hover:shadow-xl hover:shadow-pink-500/40 transition-all duration-300 inline-flex items-center">
                Book Session
                <FiChevronRight className="ml-2" />
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Portfolio Gallery */}
      <section id="gallery" className="py-16 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-200 mb-4">
              Our <span className="text-pink-500">Gallery</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              A showcase of our finest work and satisfied clients
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {portfolioItems.map((item, index) => (
              <motion.div
                key={item.id}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="group relative overflow-hidden rounded-2xl bg-gray-50 dark:bg-gray-950 shadow-lg hover:shadow-xl transition-all duration-300">
                {/* Image Container */}
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Action Buttons */}
                  <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button
                      onClick={() => setSelectedImage(index)}
                      className="bg-white/90 dark:bg-gray-800/90 p-2 rounded-full hover:bg-white dark:hover:bg-gray-800 transition-colors"
                      title="View Larger">
                      <FiZoomIn className="h-5 w-5 text-gray-800 dark:text-gray-200" />
                    </button>
                    <button
                      className="bg-white/90 dark:bg-gray-800/90 p-2 rounded-full hover:bg-white dark:hover:bg-gray-800 transition-colors"
                      title="Like">
                      <FiHeart className="h-5 w-5 text-gray-800 dark:text-gray-200" />
                    </button>
                  </div>

                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-gradient-to-r from-pink-500 to-purple-500 text-white text-xs font-medium rounded-full">
                      {item.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">
                      {item.title}
                    </h3>
                    <div className="flex items-center text-gray-500 dark:text-gray-400">
                      <FiHeart className="h-4 w-4 mr-1" />
                      <span className="text-sm">{item.likes}</span>
                    </div>
                  </div>

                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400 text-xs rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="py-16 bg-gray-50 dark:bg-gray-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-200 mb-4">
              Client <span className="text-pink-500">Reviews</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              See what our clients have to say about their experience
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-pink-100 dark:border-purple-900/30 shadow-lg">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <FiStar
                      key={i}
                      className="h-5 w-5 text-yellow-500 fill-current"
                    />
                  ))}
                </div>

                <p className="text-gray-600 dark:text-gray-400 italic mb-6">
                  "{testimonial.text}"
                </p>

                <div className="flex items-center">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden mr-4">
                    <Image
                      src={testimonial.image}
                      alt={testimonial.name}
                      fill
                      className="object-cover"
                      sizes="48px"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-gray-100">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {testimonial.service}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Media Section */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}>
            <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-200 mb-4">
              Follow Our <span className="text-pink-500">Work</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
              See more of our work and behind-the-scenes on social media
            </p>

            <div className="flex justify-center gap-6 mb-8">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-pink-500 to-purple-600 text-white p-4 rounded-full hover:shadow-lg hover:shadow-pink-500/30 transition-all duration-300">
                <FiInstagram className="h-6 w-6" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-4 rounded-full hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300">
                <FiFacebook className="h-6 w-6" />
              </a>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-md mx-auto">
              {portfolioItems.slice(0, 4).map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="relative aspect-square rounded-xl overflow-hidden group cursor-pointer"
                  onClick={() => setSelectedImage(index)}>
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                    sizes="(max-width: 640px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <FiZoomIn className="h-6 w-6 text-white" />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-pink-500 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}>
            <h2 className="text-3xl font-bold text-white mb-6">
              Like What You See?
            </h2>
            <p className="text-pink-100 mb-8 text-lg">
              Book your appointment today for a similar transformation
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="/booking"
                className="bg-white text-pink-600 px-8 py-3 rounded-full font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
                Book Now
              </a>
              <a
                href="/contact"
                className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-full font-bold hover:bg-white/10 hover:scale-105 transition-all duration-300">
                Get Quote
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Image Modal */}
      {selectedImage !== null && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 text-white p-2 hover:bg-white/10 rounded-full transition-colors">
            <FiX className="h-6 w-6" />
          </button>

          <button
            onClick={handlePrevImage}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white p-2 hover:bg-white/10 rounded-full transition-colors">
            <FiChevronLeft className="h-8 w-8" />
          </button>

          <button
            onClick={handleNextImage}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white p-2 hover:bg-white/10 rounded-full transition-colors">
            <FiChevronRightIcon className="h-8 w-8" />
          </button>

          <div className="relative w-full max-w-4xl h-[80vh]">
            <Image
              src={portfolioItems[selectedImage].image}
              alt={portfolioItems[selectedImage].title}
              fill
              className="object-contain"
              sizes="100vw"
            />

            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
              <h3 className="text-2xl font-bold text-white mb-2">
                {portfolioItems[selectedImage].title}
              </h3>
              <p className="text-gray-200">
                {portfolioItems[selectedImage].description}
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                {portfolioItems[selectedImage].tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-white/20 text-white text-sm rounded-full backdrop-blur-sm">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white">
            {selectedImage + 1} / {portfolioItems.length}
          </div>
        </div>
      )}
    </main>
  );
}
