"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { FaQuoteLeft } from 'react-icons/fa';

const testimonials = [
  {
    text: "Odisha Ore Hub has been our primary supplier for over 5 years. Their consistency in grade and reliable delivery schedules have been crucial for our production stability.",
    name: "Marcus Finn",
    title: "CEO, Axura Metals",
    image: "/images/user-1.png"
  },
  {
    text: "The quality of iron ore concentrate we receive is exceptional. Their team is professional and understands the complexities of the global mineral market.",
    name: "Sarah Chen",
    title: "Operations Director, Global Steel",
    image: "/images/user-1.png"
  },
  {
    text: "Reliable logistics and transparent communication. Odisha Ore Hub is definitely the benchmark for mineral sourcing in India.",
    name: "Rajesh Kumar",
    title: "Logistics Manager, Tata Industries",
    image: "/images/user-1.png"
  }
];

const TestimonialSlider = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col justify-center h-full">
      <div className="bg-[#000066] p-12 rounded-3xl shadow-2xl relative overflow-hidden min-h-[400px] flex flex-col justify-between">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-bl-full" />
        <FaQuoteLeft className="text-[#FFD700] text-4xl mb-6 opacity-50" />
        
        <div className="relative z-10">
          {testimonials.map((t, i) => (
            <div 
              key={i}
              className={`transition-all duration-700 absolute inset-0 flex flex-col justify-center ${i === current ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10 pointer-events-none'}`}
            >
              <p className="text-white italic text-xl md:text-2xl leading-relaxed mb-12">
                "{t.text}"
              </p>
              
              <div className="flex items-center space-x-4">
                <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-[#FFD700]">
                    <Image src={t.image} alt={t.name} fill className="object-cover" />
                </div>
                <div>
                    <h4 className="font-bold text-white text-lg">{t.name}</h4>
                    <p className="text-[#FFD700] text-xs uppercase font-bold tracking-widest">{t.title}</p>
                </div>
              </div>
            </div>
          ))}
          {/* Spacer to maintain height */}
          <div className="opacity-0 pointer-events-none">
            <p className="text-xl md:text-2xl mb-12">"{testimonials[0].text}"</p>
            <div className="h-16"></div>
          </div>
        </div>
      </div>

      <div className="flex justify-center mt-8 space-x-3">
        {testimonials.map((_, i) => (
          <button 
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-2 transition-all rounded-full ${i === current ? 'bg-[#000066] w-8' : 'bg-gray-300 w-2'}`}
          />
        ))}
      </div>
    </div>
  );
};

export default TestimonialSlider;
