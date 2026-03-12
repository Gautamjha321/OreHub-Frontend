"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`w-full z-50 transition-all duration-300 ${isScrolled ? 'fixed top-0 bg-[#000066] shadow-lg py-2' : 'relative bg-[#000066]/90 py-4'}`}>
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <div className="bg-white p-2 rounded-full shadow-lg">
            <Image src="/images/logo.png" alt="Odisha Ore Hub" width={65} height={65} className="object-contain" />
          </div>
          <div className="flex flex-col">
            <span className="text-white font-bold text-xl leading-tight">ODISHA ORE HUB</span>
            <span className="text-[#FFD700] text-[10px] tracking-[0.2em] font-medium">SINCE 2025</span>
          </div>
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center space-x-10">
          <Link href="/" className="text-white font-semibold border-b-2 border-[#FFD700] pb-1">HOME</Link>
          <Link href="/about" className="text-white/80 hover:text-white font-semibold transition-colors">ABOUT US</Link>
          <Link href="/materials" className="text-white/80 hover:text-white font-semibold transition-colors">MATERIALS</Link>
          <Link href="/projects" className="text-white/80 hover:text-white font-semibold transition-colors">OUR PROJECTS</Link>
          <Link href="/contact" className="text-white/80 hover:text-white font-semibold transition-colors">CONTACT US</Link>
        </div>

        {/* CTA Button */}
        <Link href="/shop" className="px-8 py-3 bg-white text-[#000066] rounded-full font-bold transition-all shadow-md hover:bg-[#FFD700] hover:text-[#000066] border-2 border-transparent hover:border-white text-sm uppercase tracking-wider">
          SHOP NOW
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
