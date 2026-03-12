"use client";

import React from 'react';
import { FaMapMarkerAlt, FaPhoneAlt, FaSearch, FaUser, FaHeart, FaShoppingCart, FaFacebookF, FaTwitter, FaLinkedinIn } from 'react-icons/fa';

const TopHeader = () => {
  return (
    <div className="w-full bg-[#000066] text-white text-sm py-2 px-4 shadow-sm">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        {/* Left: Contact Info */}
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2">
            <FaMapMarkerAlt className="text-[#FFD700]" />
            <span>Bhubaneswar, Odisha</span>
          </div>
          <div className="flex items-center space-x-2">
            <FaPhoneAlt className="text-[#FFD700]" />
            <span>+91 83288 93195</span>
          </div>
        </div>

        {/* Center: Search */}
        <div className="relative w-full md:w-1/3">
          <input 
            type="text" 
            placeholder="Search products..." 
            className="w-full bg-white/10 border border-white/20 rounded-full py-1 px-4 focus:outline-none focus:bg-white/20 transition-all text-white placeholder-white/60"
          />
          <FaSearch className="absolute right-3 top-1/2 -translate-y-1/2 text-white/60" />
        </div>

        {/* Right: Social & Actions */}
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-4 border-r border-white/20 pr-6">
             <FaUser className="cursor-pointer hover:text-[#FFD700] transition-colors" title="Account" />
             <FaHeart className="cursor-pointer hover:text-[#FFD700] transition-colors" title="Wishlist" />
             <div className="relative cursor-pointer hover:text-[#FFD700] transition-colors">
               <FaShoppingCart title="Cart" />
               <span className="absolute -top-2 -right-2 bg-red-500 text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">0</span>
             </div>
          </div>
          <div className="flex items-center space-x-3">
            <span className="text-white/60">Follow:</span>
            <FaFacebookF className="cursor-pointer hover:text-[#FFD700] transition-colors" />
            <FaTwitter className="cursor-pointer hover:text-[#FFD700] transition-colors" />
            <FaLinkedinIn className="cursor-pointer hover:text-[#FFD700] transition-colors" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopHeader;
