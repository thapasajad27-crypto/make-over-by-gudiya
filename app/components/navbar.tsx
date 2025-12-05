// app/components/Navbar.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { FiMenu, FiX, FiInstagram, FiFacebook } from "react-icons/fi";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Portfolio", path: "/portfolio" },
    { name: "Booking", path: "/booking" },
    { name: "Contact", path: "/contact" },
  ];

  const socialLinks = [
    {
      icon: <FiInstagram className="h-5 w-5" />,
      href: "https://instagram.com",
      label: "Instagram",
    },
    {
      icon: <FiFacebook className="h-5 w-5" />,
      href: "https://facebook.com",
      label: "Facebook",
    },
  ];

  // Check if link is active based on current pathname
  const isActive = (path: string) => {
    if (path === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(path);
  };

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/95 dark:bg-gray-900/95 backdrop-blur-lg shadow-lg py-2"
          : "bg-gradient-to-r from-white to-pink-50 dark:from-gray-900 dark:to-gray-800 py-4"
      }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Enhanced Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-3 group">
              {/* Beautiful G Logo Container */}
              <div className="relative">
                {/* Glow effect */}
                <div className="absolute -inset-4 bg-gradient-to-r from-pink-400 via-purple-500 to-pink-400 rounded-full blur-xl opacity-30 group-hover:opacity-50 transition-all duration-500 animate-pulse"></div>

                {/* Main logo circle with gradient border */}
                <div className="relative flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br from-pink-500 via-purple-600 to-pink-500 p-0.5">
                  {/* Inner circle */}
                  <div className="flex items-center justify-center w-full h-full rounded-full bg-white dark:bg-gray-900">
                    {/* Beautiful G letter */}
                    <span className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
                      G
                    </span>
                  </div>

                  {/* Decorative dots */}
                  <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-pink-400"></div>
                  <div className="absolute -bottom-1 -left-1 w-2 h-2 rounded-full bg-purple-400"></div>
                </div>
              </div>

              {/* Brand name with better spacing */}
              <div className="flex flex-col">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent tracking-tight">
                  Make Over
                </h1>
                <p className="text-xs text-gray-500 dark:text-gray-400 tracking-wide font-medium">
                  by Gudiya
                </p>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.path}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  isActive(link.path)
                    ? "bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-lg shadow-pink-500/30"
                    : "text-gray-700 dark:text-gray-300 hover:bg-pink-50 dark:hover:bg-gray-800 hover:text-pink-600 dark:hover:text-pink-400"
                }`}>
                {link.name}
              </Link>
            ))}
          </div>

          {/* Social Links & CTA */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="flex items-center space-x-3 border-r border-gray-200 dark:border-gray-700 pr-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 dark:text-gray-400 hover:text-pink-500 dark:hover:text-pink-400 transition-colors duration-300 hover:scale-110 transform">
                  {social.icon}
                </a>
              ))}
            </div>
            <Link
              href="/booking"
              className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-6 py-2.5 rounded-full font-semibold text-sm shadow-lg shadow-pink-500/30 hover:shadow-xl hover:shadow-pink-500/40 hover:scale-105 transition-all duration-300">
              Book Now
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-gray-700 dark:text-gray-300 hover:text-pink-500 dark:hover:text-pink-400 focus:outline-none"
            aria-label="Toggle menu"
            aria-expanded={isOpen}>
            {isOpen ? (
              <FiX className="h-7 w-7" />
            ) : (
              <FiMenu className="h-7 w-7" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <div
        className={`md:hidden transition-all duration-500 ease-in-out ${
          isOpen
            ? "max-h-screen opacity-100"
            : "max-h-0 opacity-0 overflow-hidden"
        }`}>
        <div className="px-4 pt-4 pb-8 space-y-4 bg-white dark:bg-gray-900 shadow-xl border-t border-gray-100 dark:border-gray-800 overflow-y-auto max-h-[calc(100vh-80px)]">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.path}
              className={`block px-4 py-3 rounded-xl text-base font-medium transition-all duration-300 ${
                isActive(link.path)
                  ? "bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-md"
                  : "text-gray-700 dark:text-gray-300 hover:bg-pink-50 dark:hover:bg-gray-800"
              }`}>
              {link.name}
            </Link>
          ))}

          <div className="pt-4 border-t border-gray-100 dark:border-gray-800 space-y-4">
            {/* Social links */}
            <div className="flex justify-center space-x-6 mb-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 dark:text-gray-400 hover:text-pink-500 dark:hover:text-pink-400 transition-colors duration-300 p-3 hover:bg-pink-50 dark:hover:bg-gray-800 rounded-full">
                  <span className="text-xl">{social.icon}</span>
                </a>
              ))}
            </div>

            {/* Book Now Button - Mobile */}
            <Link
              href="/booking"
              className="block w-full text-center bg-gradient-to-r from-pink-500 to-purple-600 text-white px-6 py-3 rounded-full font-semibold text-sm shadow-lg hover:shadow-xl transition-all duration-300">
              Book Appointment
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
