"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaChevronRight } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-[#000033] text-white pt-20 pb-10">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* About Column */}
        <div className="space-y-6">
          <Link href="/" className="flex items-center space-x-2">
            <div className="bg-white p-1 rounded-full">
              <Image src="/images/logo.png" alt="Odisha Ore Hub" width={50} height={50} className="object-contain" />
            </div>
            <span className="text-white font-bold text-lg">ODISHA ORE HUB</span>
          </Link>
          <p className="text-white/60 leading-relaxed text-sm">
            Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC.
          </p>
          <div className="space-y-3">
            <div className="flex items-start space-x-3">
              <FaMapMarkerAlt className="text-[#FFD700] mt-1 shrink-0" />
              <span className="text-white/80 text-sm">Bhubaneswar, Odisha</span>
            </div>
            <div className="flex items-center space-x-3">
              <FaPhoneAlt className="text-[#FFD700] shrink-0" />
              <span className="text-white/80 text-sm">+91 83288 93195</span>
            </div>
            <div className="flex items-center space-x-3">
              <FaEnvelope className="text-[#FFD700] shrink-0" />
              <span className="text-white/80 text-sm">info@odishaorehub.com</span>
            </div>
          </div>
        </div>

        {/* Company Links */}
        <div>
          <h4 className="text-xl font-bold mb-8 relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-12 after:h-1 after:bg-[#FFD700]">COMPANY</h4>
          <ul className="space-y-4">
            {['About Us', 'Our Business', 'Our Presence', 'Our Projects', 'Gallery', 'Quality Control'].map((item) => (
              <li key={item}>
                <Link href="#" className="text-white/60 hover:text-[#FFD700] transition-colors flex items-center group">
                  <FaChevronRight className="text-[10px] mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services Links */}
        <div>
          <h4 className="text-xl font-bold mb-8 relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-12 after:h-1 after:bg-[#FFD700]">SERVICES</h4>
          <ul className="space-y-4">
            {['Iron Ore Mining', 'Iron Ore Export', 'Iron Ore Domestic Trading', 'Iron Ore Beneficiation', 'Palletization', 'Sponge Iron', 'Steel Billets'].map((item) => (
              <li key={item}>
                <Link href="#" className="text-white/60 hover:text-[#FFD700] transition-colors flex items-center group">
                  <FaChevronRight className="text-[10px] mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter / Contact (Placeholder for future backend) */}
        <div>
          <h4 className="text-xl font-bold mb-8 relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-12 after:h-1 after:bg-[#FFD700]">NEWSLETTER</h4>
          <p className="text-white/60 text-sm mb-6">Subscribe to our newsletter for latest industrial updates.</p>
          <div className="flex flex-col space-y-3">
            <input 
              type="email" 
              placeholder="Your Email Address" 
              className="bg-white/10 border border-white/20 rounded py-3 px-4 text-white focus:outline-none focus:border-[#FFD700]"
            />
            <button className="btn btn-accent w-full py-3 rounded font-bold">SUBSCRIBE</button>
          </div>
        </div>
      </div>

      <div className="container mx-auto mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-sm text-white/40">
        <p>&copy; 2025 ODISHA ORE HUB. All Rights Reserved.</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <Link href="#" className="hover:text-white transition-colors">About</Link>
          <Link href="#" className="hover:text-white transition-colors">Contact Us</Link>
          <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
