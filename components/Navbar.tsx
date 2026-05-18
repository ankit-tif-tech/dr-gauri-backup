'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import logo from '@/public/Images/logo.png';
import Link from 'next/link';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);

  const navItems = [
    { name: 'About', id: 'about' },
    { name: 'TedX', id: 'tedx' },
    { name: 'Featured', id: 'featured' },
    { name: 'Success Stories', id: 'success-stories' },
    { name: 'Awards', id: 'awards' },
    { name: 'Initiatives', id: 'initiatives' },
    { name: 'Podcasts', id: 'podcasts' },
    { name: 'Gallery', id: 'gallery', hasIcon: true },
  ];

  const scrollToSection = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    const offset = 80;
    const y = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: y, behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  useEffect(() => {
    const onScroll = () => setIsSticky(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-300 bg-white shadow-md ${isSticky ? 'shadow-md' : ''
          }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex items-center justify-between h-20">
            {/* LOGO */}
            <div className="flex-shrink-0 w-[160px] h-[94px] relative">
              <Link href="/" className="flex items-center">
                <Image
                  src={logo}
                  alt="Dr. Gauri Agarwal"
                  fill
                  className="w-full object-contain"
                  priority
                />
              </Link>
            </div>

            {/* DESKTOP NAV */}
            <div className="hidden lg:flex items-center space-x-6">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => scrollToSection(e, item.id)}
                  className="text-[20px] font-medium text-[#333333]  hover:text-teal-600 transition-colors"
                >
                  {item.name === 'Gallery' ? '' : item.name}
                  {/* {item.hasIcon && ' ↗'} */}
                </a>
              ))}
            </div>

            {/* DESKTOP CONTACTS */}
            <div className="hidden lg:flex gap-1">
              <a
                href="tel:+919240292793"
                className="flex items-center gap-2 px-3 py-1 bg-[#F1435A] text-white rounded-md text-xs font-semibold"
              >
                <span className="text-base">🇮🇳</span> +91 9240292793
              </a>
              <a
                href="tel:+919289311767"
                className="flex items-center gap-2 px-3 py-1 bg-[#009CDE] text-white rounded-md text-xs font-semibold"
              >
                <span className="text-base">🌎</span> +91 9289311767
              </a>
            </div>

            {/* MOBILE TOGGLE */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 text-gray-800"
            >
              {isMenuOpen ? (
                <span className="text-3xl font-light">&times;</span>
              ) : (
                <div className="space-y-1.5">
                  <span className="block w-6 h-0.5 bg-gray-800"></span>
                  <span className="block w-6 h-0.5 bg-gray-800"></span>
                  <span className="block w-6 h-0.5 bg-gray-800"></span>
                </div>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* FULL SCREEN MOBILE MENU */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.4, ease: 'easeInOut' }}
            className="fixed inset-0 bg-white z-[55] flex flex-col lg:hidden"
          >
            {/* Header in Menu to match Figma Close placement */}
            <div className="flex justify-between items-center px-6 h-20 ">
              <Image
                src={logo}
                alt="Logo"
                width={120}
                height={40}
                className="h-10 w-auto object-contain"
              />
              <button
                onClick={() => setIsMenuOpen(false)}
                className="text-4xl font-light text-gray-500"
              >
                &times;
              </button>
            </div>

            {/* Grid Items */}
            <div className="flex flex-col justify-between h-full">
              <div className="grid grid-cols-2 gap-x-10 gap-y-8 px-6 mt-8">
              {navItems.map((item) => (
                <div key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => scrollToSection(e, item.id)}
                    className="text-lg font-medium text-gray-800 block"
                  >
                    {item.name}
                    {item.hasIcon && <span className="text-sm ml-1">↗</span>}
                  </a>

                  <div className="w-full h-[1px] bg-[#20202099] mt-3"></div>
                </div>
              ))}
            </div>

            {/* Bottom Contact Buttons */}
            <div className="p-2 sm:py-2 pb-6 flex  gap-4">
              <a
                href="tel:+919240292793"
                className="flex items-center justify-center gap-3 w-full py-2 sm:py-4 bg-[#F1435A] text-white rounded-xl font-bold text-xs sm:text-md sm:text-lg"
              >
                <span className="text-xl">🇮🇳</span> +91 9240292793
              </a>
              <a
                href="tel:+919289311767"
                className="flex items-center justify-center gap-3 w-full py-2 sm:py-4 bg-[#009CDE] text-white rounded-xl font-bold  text-xs sm:text-md sm:text-lg"
              >
                <span className="text-xl">🌎</span> +91 9289311767
              </a>
            </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
