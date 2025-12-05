// app/components/Footer.tsx
import Link from "next/link";
import {
  FiInstagram,
  FiFacebook,
  FiMail,
  FiPhone,
  FiMapPin,
  FiHeart,
} from "react-icons/fi";
import { FaTiktok } from "react-icons/fa";
import { MdOutlineEmail, MdOutlineBrush } from "react-icons/md";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Portfolio", path: "/portfolio" },
    { name: "Booking", path: "/booking" },
    { name: "Contact", path: "/contact" },
  ];

  const services = [
    { name: "Bridal Makeup" },
    { name: "Party Makeup" },
    { name: "Engagement Makeup" },
    { name: "Facial Treatments" },
    { name: "Skin Care" },
    { name: "Hair Styling" },
  ];

  const socialLinks = [
    {
      icon: <FiInstagram className="h-5 w-5" />,
      href: "https://instagram.com",
      label: "Instagram",
      color: "hover:text-pink-600 dark:hover:text-pink-400",
    },
    {
      icon: <FaTiktok className="h-5 w-5" />,
      href: "https://www.tiktok.com/@makeoverbygudiya29",
      label: "TikTok",
      color: "hover:text-gray-900 dark:hover:text-white",
    },
    {
      icon: <FiFacebook className="h-5 w-5" />,
      href: "https://facebook.com",
      label: "Facebook",
      color: "hover:text-blue-600 dark:hover:text-blue-400",
    },
    {
      icon: <MdOutlineEmail className="h-5 w-5" />,
      href: "mailto:makeoverbygudiya@example.com",
      label: "Email",
      color: "hover:text-red-500 dark:hover:text-red-400",
    },
  ];

  const contactInfo = [
    {
      icon: <FiPhone className="h-4 w-4" />,
      text: "+977 980-XXXXXXX",
      href: "tel:+9779800000000",
    },
    {
      icon: <FiMail className="h-4 w-4" />,
      text: "hello@makeoverbygudiya.com",
      href: "mailto:hello@makeoverbygudiya.com",
    },
    {
      icon: <FiMapPin className="h-4 w-4" />,
      text: "Butwal, Nepal",
      href: "https://maps.google.com/?q=Butwal+Nepal",
    },
  ];

  return (
    <footer className="bg-gradient-to-b from-white to-pink-50 dark:from-gray-900 dark:to-gray-950 border-t border-gray-200 dark:border-gray-800">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column - Updated Logo */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <div className="relative group">
                {/* Glow effect */}
                <div className="absolute -inset-3 bg-gradient-to-r from-pink-400 via-purple-500 to-pink-400 rounded-full blur opacity-30 group-hover:opacity-50 transition-all duration-500"></div>

                {/* Main logo circle with gradient border */}
                <div className="relative flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-pink-500 via-purple-600 to-pink-500 p-0.5">
                  {/* Inner circle */}
                  <div className="flex items-center justify-center w-full h-full rounded-full bg-white dark:bg-gray-900">
                    {/* Beautiful G letter with makeup brush */}
                    <div className="relative">
                      {/* G letter */}
                      <span className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
                        G
                      </span>

                      {/* Makeup brush icon overlay */}
                      <MdOutlineBrush className="absolute -top-2 -right-3 h-5 w-5 text-pink-500 rotate-45 transform group-hover:rotate-90 transition-transform duration-300" />
                    </div>
                  </div>

                  {/* Decorative dots */}
                  <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-pink-400"></div>
                  <div className="absolute -bottom-1 -left-1 w-2 h-2 rounded-full bg-purple-400"></div>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
                  Make Over
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 -mt-1">
                  by Gudiya
                </p>
              </div>
            </div>

            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
              Transforming beauty with precision and passion. Professional
              makeup artistry for every special occasion in your life.
            </p>

            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`bg-white dark:bg-gray-800 p-3 rounded-full shadow-sm hover:shadow-lg transition-all duration-300 ${social.color} border border-gray-100 dark:border-gray-700 hover:scale-110 transform`}>
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-6 pb-2 border-b border-gray-100 dark:border-gray-800">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.path}
                    className="text-gray-600 dark:text-gray-400 hover:text-pink-500 dark:hover:text-pink-400 transition-colors duration-300 flex items-center group">
                    <span className="w-0 h-0.5 bg-pink-500 group-hover:w-3 mr-2 transition-all duration-300"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-6 pb-2 border-b border-gray-100 dark:border-gray-800">
              Our Services
            </h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.name}>
                  <span className="text-gray-600 dark:text-gray-400 hover:text-pink-500 dark:hover:text-pink-400 transition-colors duration-300 flex items-center group cursor-pointer">
                    <span className="w-0 h-0.5 bg-purple-500 group-hover:w-3 mr-2 transition-all duration-300"></span>
                    {service.name}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-6 pb-2 border-b border-gray-100 dark:border-gray-800">
              Contact Us
            </h3>
            <ul className="space-y-4">
              {contactInfo.map((contact, index) => (
                <li key={index}>
                  <a
                    href={contact.href}
                    className="flex items-start space-x-3 text-gray-600 dark:text-gray-400 hover:text-pink-500 dark:hover:text-pink-400 transition-colors duration-300">
                    <span className="mt-0.5 text-pink-500 dark:text-pink-400">
                      {contact.icon}
                    </span>
                    <span className="text-sm">{contact.text}</span>
                  </a>
                </li>
              ))}
            </ul>

            {/* Newsletter Signup */}
            <div className="mt-8">
              <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                Subscribe for Updates
              </h4>
              <form className="flex flex-col space-y-3">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="px-4 py-2.5 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                />
                <button
                  type="submit"
                  className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-4 py-2.5 rounded-lg font-medium text-sm hover:shadow-lg hover:shadow-pink-500/25 transition-all duration-300">
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Fixed Bottom Bar - Improved Mobile Design */}
      <div className="border-t border-gray-200 dark:border-gray-800 bg-white/50 dark:bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="flex flex-col items-center text-center space-y-4 sm:space-y-0 sm:flex-row sm:justify-between">
            {/* Copyright - Improved for mobile */}
            <div className="text-sm text-gray-500 dark:text-gray-400">
              <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-start space-y-2 sm:space-y-0">
                <p className="flex items-center flex-wrap justify-center">
                  <span>&copy; {currentYear} Make Over by Gudiya.</span>
                  <span className="hidden sm:inline mx-1">|</span>
                  <span className="block sm:inline">All rights reserved.</span>
                </p>
                <p className="flex items-center text-xs sm:text-sm mt-2 sm:mt-0 sm:ml-3">
                  <FiHeart className="h-3 w-3 mx-1 text-pink-500 animate-pulse" />
                  Crafted with passion
                </p>
              </div>
            </div>

            {/* Policy Links - Improved mobile layout */}
            <div className="flex flex-wrap justify-center gap-3 sm:gap-6 text-xs sm:text-sm">
              <Link
                href="/privacy"
                className="text-gray-500 dark:text-gray-400 hover:text-pink-500 dark:hover:text-pink-400 transition-colors duration-300 px-2 py-1">
                Privacy Policy
              </Link>
              <span className="hidden sm:inline text-gray-300 dark:text-gray-600">
                |
              </span>
              <Link
                href="/terms"
                className="text-gray-500 dark:text-gray-400 hover:text-pink-500 dark:hover:text-pink-400 transition-colors duration-300 px-2 py-1">
                Terms of Service
              </Link>
              <span className="hidden sm:inline text-gray-300 dark:text-gray-600">
                |
              </span>
              <Link
                href="/cancellation"
                className="text-gray-500 dark:text-gray-400 hover:text-pink-500 dark:hover:text-pink-400 transition-colors duration-300 px-2 py-1">
                Cancellation Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
