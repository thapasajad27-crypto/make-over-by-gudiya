// app/page.tsx
"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  FiCheck,
  FiStar,
  FiClock,
  FiAward,
  FiChevronRight,
  FiPlay,
} from "react-icons/fi";
import { MdOutlineBrush, MdOutlineSpa } from "react-icons/md";

export default function Home() {
  const featuredServices = [
    {
      title: "Bridal Makeup",
      description: "Complete bridal makeup with trial sessions",
      icon: <MdOutlineBrush className="h-6 w-6" />,
      image: "/makeup/makeup1.jpg",
      features: ["Trial Session", "Custom Design", "All Day Lasting"],
    },
    {
      title: "Party Makeup",
      description: "Glamorous looks for special occasions",
      icon: <MdOutlineBrush className="h-6 w-6" />,
      image: "/makeup/makeup2.jpg",
      features: ["Custom Look", "Skin Prep", "False Lashes"],
    },
    {
      title: "Facial Care",
      description: "Professional skincare treatments",
      icon: <MdOutlineSpa className="h-6 w-6" />,
      image: "/makeup/makeup4.jpg",
      features: ["Deep Cleansing", "Hydration", "Face Massage"],
    },
  ];

  const testimonials = [
    {
      name: "Priya Sharma",
      role: "Bride",
      text: "Gudiya transformed me into a princess on my wedding day. Her attention to detail was incredible!",
      rating: 5,
      image: "/makeup/makeup1.jpg",
    },
    {
      name: "Riya Patel",
      role: "Party Makeup",
      text: "The best makeup experience! Lasted all night and received so many compliments.",
      rating: 5,
      image: "/makeup/makeup2.jpg",
    },
    {
      name: "Anjali Singh",
      role: "Engagement Makeup",
      text: "Natural, glowing makeup that looked perfect in all the photos. Highly recommended!",
      rating: 5,
      image: "/makeup/makeup3.jpg",
    },
  ];

  const stats = [
    { number: "500+", label: "Happy Clients" },
    { number: "5+", label: "Years Experience" },
    { number: "50+", label: "Bridal Makeups" },
    { number: "100%", label: "Satisfaction" },
  ];

  const features = [
    { icon: <FiAward />, text: "Certified Professional" },
    { icon: <FiClock />, text: "Flexible Timing" },
    { icon: <FiStar />, text: "Premium Products" },
    { icon: <FiCheck />, text: "Hygiene First" },
  ];

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-pink-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-purple-900/20">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgba(236, 72, 153, 0.2) 1px, transparent 0)`,
              backgroundSize: "40px 40px",
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}>
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400 text-sm font-medium mb-6">
                <MdOutlineBrush className="h-4 w-4 mr-2" />
                Professional Makeup Artist
              </div>

              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                <span className="block text-gray-900 dark:text-gray-100">
                  Transform Your
                </span>
                <span className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
                  Beauty Experience
                </span>
              </h1>

              <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-2xl">
                Professional makeup artistry for every special occasion. Let us
                enhance your natural beauty with precision, passion, and premium
                products.
              </p>

              <div className="flex flex-wrap gap-4 mb-8">
                {features.map((feature, idx) => (
                  <div
                    key={idx}
                    className="flex items-center text-gray-600 dark:text-gray-400">
                    <span className="text-pink-500 mr-2">{feature.icon}</span>
                    <span className="text-sm">{feature.text}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-4">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}>
                  <Link
                    href="/booking"
                    className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-3 rounded-full font-semibold shadow-lg shadow-pink-500/30 hover:shadow-xl hover:shadow-pink-500/40 transition-all duration-300 flex items-center group">
                    Book Appointment
                    <FiChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}>
                  <Link
                    href="/services"
                    className="bg-white dark:bg-gray-800 text-gray-800 dark:text-white px-8 py-3 rounded-full font-semibold border border-gray-200 dark:border-gray-700 hover:border-pink-300 dark:hover:border-pink-600 hover:shadow-lg transition-all duration-300 flex items-center">
                    <FiPlay className="mr-2" />
                    View Services
                  </Link>
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative">
              <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="/makeup/makeup1.jpg"
                  alt="Makeup by Gudiya"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

                {/* Floating Stats */}
                <div className="absolute bottom-6 left-6 right-6 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-2xl p-4">
                  <div className="grid grid-cols-4 gap-4">
                    {stats.map((stat, idx) => (
                      <div key={idx} className="text-center">
                        <div className="text-xl font-bold text-gray-900 dark:text-white">
                          {stat.number}
                        </div>
                        <div className="text-xs text-gray-600 dark:text-gray-400">
                          {stat.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              Our <span className="text-pink-500">Featured</span> Services
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Professional beauty services tailored to enhance your natural
              features
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {featuredServices.map((service, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -8 }}
                className="group cursor-pointer">
                <div className="bg-gradient-to-br from-white to-pink-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800 shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute top-4 left-4 bg-pink-500 text-white p-2 rounded-full">
                      {service.icon}
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      {service.description}
                    </p>

                    <div className="space-y-2 mb-6">
                      {service.features.map((feature, fIdx) => (
                        <div
                          key={fIdx}
                          className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                          <FiCheck className="h-4 w-4 text-green-500 mr-2" />
                          {feature}
                        </div>
                      ))}
                    </div>

                    <Link
                      href={`/services#${service.title
                        .toLowerCase()
                        .replace(" ", "-")}`}
                      className="inline-flex items-center text-pink-600 dark:text-pink-400 font-medium group-hover:text-pink-700 dark:group-hover:text-pink-300">
                      Learn more
                      <FiChevronRight className="ml-1 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center text-gray-600 dark:text-gray-400 hover:text-pink-500 dark:hover:text-pink-400 transition-colors">
              View all services
              <FiChevronRight className="ml-2" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gradient-to-br from-pink-50 to-purple-50 dark:from-gray-900 dark:to-purple-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative">
              <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/makeup/makeup3.jpg"
                  alt="Makeup Process"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-6">
                Why Choose{" "}
                <span className="text-pink-500">Make Over by Gudiya</span>
              </h2>

              <div className="space-y-6">
                {[
                  {
                    title: "Expert Artists",
                    description:
                      "Our certified makeup artists have years of experience in creating stunning looks for every occasion.",
                  },
                  {
                    title: "Premium Products",
                    description:
                      "We use only high-quality, cruelty-free makeup brands to ensure the best results for your skin.",
                  },
                  {
                    title: "Personalized Service",
                    description:
                      "Every makeup session is tailored to your unique features, skin tone, and personal style.",
                  },
                  {
                    title: "Hygiene First",
                    description:
                      "All tools are sanitized and single-use applicators are used for every client's safety.",
                  },
                ].map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex items-start">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 flex items-center justify-center mr-4">
                      <FiCheck className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">
                        {item.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              What Our <span className="text-pink-500">Clients</span> Say
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Don&apos;t just take our word for it - hear from our satisfied
              clients
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-gradient-to-br from-pink-50 to-purple-50 dark:from-gray-800 dark:to-purple-900/20 p-6 rounded-2xl border border-pink-100 dark:border-purple-900/30">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FiStar
                      key={i}
                      className="h-5 w-5 text-yellow-500 fill-current"
                    />
                  ))}
                </div>

                <p className="text-gray-600 dark:text-gray-400 italic mb-6">
                  {testimonial.text}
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
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-pink-500 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready for Your Makeover?
            </h2>

            <p className="text-pink-100 mb-8 text-lg max-w-2xl mx-auto">
              Book your appointment today and experience professional makeup
              artistry that brings out your best self
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}>
                <Link
                  href="/booking"
                  className="bg-white text-pink-600 px-8 py-3 rounded-full font-bold shadow-lg hover:shadow-xl transition-all duration-300 inline-flex items-center">
                  Book Now
                  <FiChevronRight className="ml-2" />
                </Link>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}>
                <Link
                  href="/contact"
                  className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-full font-bold hover:bg-white/10 transition-all duration-300 inline-flex items-center">
                  Contact Us
                  <FiChevronRight className="ml-2" />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
