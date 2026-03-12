"use client";

import React, { useState } from 'react';
import { FaPlus, FaMinus } from 'react-icons/fa';

const faqs = [
  {
    q: "What is your global reach?",
    a: "We export to over 20 countries worldwide with specialized logistics and international shipping partnerships to ensure timely delivery."
  },
  {
    q: "How do you ensure quality?",
    a: "Our ore undergoes rigorous testing at certified laboratories to meet ISO standards. Every shipment is accompanied by a detailed certificate of analysis."
  },
  {
    q: "Do you offer customized blends?",
    a: "Yes, we can provide specific chemical compositions and particle size distributions as per your specific furnace requirements."
  },
  {
    q: "What are your payment terms?",
    a: "We offer flexible payment options including LC (Letter of Credit) and standard bank transfers, tailored to our long-term partners."
  }
];

const FAQAccordion = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="space-y-4">
      {faqs.map((faq, i) => (
        <div 
          key={i} 
          className={`bg-white rounded-xl overflow-hidden transition-all duration-300 border ${activeIndex === i ? 'border-[#000066] shadow-md' : 'border-gray-100 shadow-sm'}`}
        >
          <button 
            onClick={() => toggleFAQ(i)}
            className="w-full flex justify-between items-center p-6 text-left group"
          >
            <h4 className={`font-bold transition-colors ${activeIndex === i ? 'text-[#000066]' : 'text-gray-700'}`}>
              {faq.q}
            </h4>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${activeIndex === i ? 'bg-[#000066] text-white rotate-180' : 'bg-gray-50 text-[#FFD700]'}`}>
              {activeIndex === i ? <FaMinus size={12} /> : <FaPlus size={12} />}
            </div>
          </button>
          
          <div 
            className={`overflow-hidden transition-all duration-300 ease-in-out ${activeIndex === i ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}
          >
            <div className="p-6 pt-0 text-gray-500 leading-relaxed text-sm border-t border-gray-50 bg-gray-50/30">
              {faq.a}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FAQAccordion;
