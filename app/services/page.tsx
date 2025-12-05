// app/services/page.tsx
"use client";

import { easeOut, motion } from "framer-motion";
import Image from "next/image";
import { FiCheckCircle, FiClock, FiStar, FiAward } from "react-icons/fi";

export default function Services() {
  const services = [
    {
      image: "/makeup/makeup1.jpg",
      title: "Bridal Makeup",
      description:
        "Complete bridal makeup package for your special day, including trial sessions and custom design.",
      duration: "3-4 hours",
      price: "Starting at $250",
      features: [
        "Trial Session",
        "Custom Design",
        "Touch-up Kit",
        "Pre-wedding Consultation",
      ],
      popular: true,
    },
    {
      image: "/makeup/makeup2.jpg",
      title: "Party Makeup",
      description:
        "Glamorous makeup for parties, events, and special occasions with long-lasting finish.",
      duration: "1-2 hours",
      price: "Starting at $120",
      features: [
        "Custom Look",
        "Long-lasting",
        "Skin Prep",
        "False Lashes Included",
      ],
      popular: false,
    },
    {
      image: "/makeup/makeup3.jpg",
      title: "Engagement Makeup",
      description:
        "Elegant and romantic makeup for engagement ceremonies with photography-ready finish.",
      duration: "2-3 hours",
      price: "Starting at $180",
      features: [
        "Photography Ready",
        "Natural Glow",
        "Hair Styling",
        "Custom Color Palette",
      ],
      popular: true,
    },
    {
      image: "/makeup/makeup4.jpg",
      title: "Facial Treatments",
      description:
        "Professional facial treatments for glowing skin using premium skincare products.",
      duration: "1 hour",
      price: "Starting at $80",
      features: [
        "Deep Cleansing",
        "Exfoliation",
        "Face Massage",
        "Hydration Mask",
      ],
      popular: false,
    },
    {
      image: "/makeup/makeup5.jpg",
      title: "Skin Care",
      description:
        "Personalized skincare routines and treatments for healthy, radiant skin.",
      duration: "1.5 hours",
      price: "Starting at $95",
      features: [
        "Skin Analysis",
        "Custom Routine",
        "Product Guidance",
        "Follow-up",
      ],
      popular: false,
    },
    {
      image: "/makeup/makeup6.jpg",
      title: "Hair Styling",
      description:
        "Professional hair styling for all occasions with premium products and tools.",
      duration: "1-2 hours",
      price: "Starting at $75",
      features: [
        "Custom Style",
        "Heat Protection",
        "Finishing Spray",
        "Hair Care Tips",
      ],
      popular: false,
    },
  ];

  const features = [
    {
      icon: <FiAward className="h-6 w-6" />,
      title: "Professional Artists",
      description: "Certified makeup artists with 5+ years of experience",
    },
    {
      icon: <FiStar className="h-6 w-6" />,
      title: "Premium Products",
      description: "Using only high-quality, cruelty-free makeup brands",
    },
    {
      icon: <FiClock className="h-6 w-6" />,
      title: "Flexible Timing",
      description: "Available for early morning and late evening appointments",
    },
    {
      icon: <FiCheckCircle className="h-6 w-6" />,
      title: "Hygiene First",
      description:
        "Sanitized tools and single-use applicators for every client",
    },
  ];

  const testimonials = [
    {
      name: "Priya Sharma",
      service: "Bridal Makeup",
      text: "Gudiya made me feel like a princess on my wedding day! Her attention to detail was amazing.",
      rating: 5,
      image: "/makeup/makeup1.jpg", // Using existing image or add client images later
    },
    {
      name: "Riya Patel",
      service: "Party Makeup",
      text: "Best makeup I've ever had! Lasted all night and got so many compliments.",
      rating: 5,
      image: "/makeup/makeup2.jpg", // Using existing image or add client images later
    },
  ];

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

  const cardHoverVariants = {
    hover: {
      y: -8,
      scale: 1.02,
      transition: {
        duration: 0.3,
        ease: easeOut,
      },
    },
  };

  const combinedVariants = {
    ...itemVariants,
    ...cardHoverVariants,
  };

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-pink-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-purple-900/20">
        {/* Dot Pattern Background */}
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgba(236, 72, 153, 0.2) 1px, transparent 0)`,
              backgroundSize: "40px 40px",
            }}
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 relative">
          <div className="text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
                Our Services
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-8">
              Professional makeup artistry and beauty services tailored to make
              you feel confident and beautiful
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="flex flex-wrap justify-center gap-4">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#services"
                className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-3 rounded-full font-semibold shadow-lg shadow-pink-500/30 hover:shadow-xl hover:shadow-pink-500/40 transition-all duration-300">
                View All Services
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="/booking"
                className="bg-white dark:bg-gray-800 text-gray-800 dark:text-white px-8 py-3 rounded-full font-semibold border border-gray-200 dark:border-gray-700 hover:border-pink-300 dark:hover:border-pink-600 hover:shadow-lg transition-all duration-300">
                Book Now
              </motion.a>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-200 mb-4">
              Why Choose{" "}
              <span className="text-pink-500">Make Over by Gudiya</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              We combine professional expertise with a personal touch to bring
              out your natural beauty
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover="hover"
                className="bg-gradient-to-br from-white to-pink-50 dark:from-gray-800 dark:to-gray-900 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 hover:border-pink-200 dark:hover:border-pink-600 transition-all duration-300 shadow-lg hover:shadow-xl">
                <motion.div
                  whileHover={{ rotate: 5, scale: 1.1 }}
                  className="w-14 h-14 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 flex items-center justify-center mb-4">
                  <div className="text-white">{feature.icon}</div>
                </motion.div>
                <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* All Services */}
      <section id="services" className="py-16 bg-gray-50 dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-200 mb-4">
              Our <span className="text-pink-500">Services</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Professional beauty services tailored to your needs
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                whileHover="hover"
                variants={combinedVariants}
                className={`bg-white dark:bg-gray-900 rounded-2xl overflow-hidden border ${
                  service.popular
                    ? "border-pink-500 shadow-xl shadow-pink-500/10 relative"
                    : "border-gray-200 dark:border-gray-800 shadow-lg"
                } hover:shadow-xl hover:border-pink-300 dark:hover:border-pink-600 transition-all duration-300`}>
                {service.popular && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.3 }}
                    className="absolute top-4 right-4 bg-gradient-to-r from-pink-500 to-purple-500 text-white text-xs font-bold px-3 py-1 rounded-full z-10">
                    Most Popular
                  </motion.div>
                )}

                <div className="relative h-48 w-full overflow-hidden">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                    className="h-full w-full relative">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      priority={index < 2}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  </motion.div>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-1">
                        {service.title}
                      </h3>
                      <motion.span
                        whileHover={{ scale: 1.05 }}
                        className="text-sm text-gray-500 dark:text-gray-400 flex items-center">
                        <FiClock className="mr-1" /> {service.duration}
                      </motion.span>
                    </div>
                  </div>

                  <p className="text-gray-600 dark:text-gray-400 mb-6">
                    {service.description}
                  </p>

                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                      Includes:
                    </h4>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <motion.li
                          key={idx}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          viewport={{ once: true }}
                          className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                          <FiCheckCircle className="h-4 w-4 text-green-500 mr-2" />
                          {feature}
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-800">
                    <div>
                      <span className="text-2xl font-bold text-gray-800 dark:text-gray-200">
                        {service.price}
                      </span>
                    </div>
                    <motion.a
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      href={`/booking?service=${encodeURIComponent(
                        service.title.toLowerCase()
                      )}`}
                      className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-6 py-2 rounded-full text-sm font-semibold hover:shadow-lg hover:shadow-pink-500/30 transition-all duration-300">
                      Book Now
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-200 mb-4">
              Client <span className="text-pink-500">Testimonials</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              See what our happy clients have to say about our services
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="bg-gradient-to-br from-pink-50 to-purple-50 dark:from-gray-800 dark:to-purple-900/20 p-6 rounded-2xl border border-pink-100 dark:border-purple-900/30 shadow-lg">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: i * 0.1 }}>
                      <FiStar className="h-5 w-5 text-yellow-500 fill-current" />
                    </motion.div>
                  ))}
                </div>
                <p className="text-gray-600 dark:text-gray-400 italic mb-6">
                  {testimonial.text}
                </p>
                <div className="flex items-center">
                  <div className="relative w-10 h-10 rounded-full overflow-hidden mr-3">
                    <Image
                      src={testimonial.image}
                      alt={testimonial.name}
                      fill
                      className="object-cover rounded-full"
                      sizes="40px"
                    />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 dark:text-gray-200">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {testimonial.service}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-pink-500 to-purple-600">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Ready to Transform Your Look?
          </h2>
          <p className="text-pink-100 mb-8 text-lg">
            Book your appointment today and experience professional makeup
            artistry
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="/booking"
              className="bg-white text-pink-600 px-8 py-3 rounded-full font-bold shadow-lg hover:shadow-xl transition-all duration-300">
              Book Appointment
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="/contact"
              className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-full font-bold hover:bg-white/10 transition-all duration-300">
              Contact Us
            </motion.a>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
