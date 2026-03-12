import TopHeader from "@/components/TopHeader";
import Navbar from "@/components/Navbar";
import HeroSlider from "@/components/HeroSlider";
import ProductCard from "@/components/ProductCard";
import Footer from "@/components/Footer";
import FAQAccordion from "@/components/FAQAccordion";
import TestimonialSlider from "@/components/TestimonialSlider";
import Image from "next/image";
import { FaShippingFast, FaHeadset, FaCreditCard, FaTags } from 'react-icons/fa';

export default function Home() {
  const products = [
    {
      title: "IRON ORE FINES",
      image: "/images/Iron-1.png",
      price: "$120.00",
      rating: 5.0,
      status: "SPECIAL OFFER",
      specs: [
        { label: "Material", value: "Iron Ore" },
        { label: "Grade", value: "62% Fe" },
        { label: "Form", value: "Fines" },
        { label: "Color", value: "Reddish" }
      ]
    },
    {
      title: "IRON ORE CONCENTRATE",
      image: "/images/Iron-4.png",
      price: "$150.00",
      rating: 4.8,
      specs: [
        { label: "Material", value: "Concentrate" },
        { label: "Grade", value: "65% Fe" },
        { label: "Form", value: "Powder" },
        { label: "Color", value: "Dark Gray" }
      ]
    },
    {
        title: "IRON ORE PELLETS",
        image: "/images/Iron-1.png",
        price: "$180.00",
        rating: 4.9,
        specs: [
          { label: "Material", value: "Pellets" },
          { label: "Grade", value: "67% Fe" },
          { label: "Form", value: "Spherical" },
          { label: "Color", value: "Silver/Gray" }
        ]
    }
  ];

  return (
    <main className="min-h-screen">
      <TopHeader />
      <Navbar />
      <HeroSlider />

      {/* Value Propositions */}
      <section className="bg-white py-8 border-b">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="flex items-center space-x-4 p-4">
                <div className="relative w-12 h-12 flex-shrink-0">
                    <Image src="/images/quality.png" alt="Worldwide Shipping" fill className="object-contain" />
                </div>
                <div>
                    <h4 className="font-bold text-[#000066] text-sm md:text-base leading-tight">Worldwide Shipping</h4>
                    <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-wider font-semibold">Enjoy free delivery on every order</p>
                </div>
            </div>
            <div className="flex items-center space-x-4 p-4">
                <div className="relative w-12 h-12 flex-shrink-0">
                    <Image src="/images/customer.png" alt="Online Customer Service" fill className="object-contain" />
                </div>
                <div>
                    <h4 className="font-bold text-[#000066] text-sm md:text-base leading-tight">Online Customer Service</h4>
                    <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-wider font-semibold">Call our expert +91 83288 93195</p>
                </div>
            </div>
            <div className="flex items-center space-x-4 p-4">
                <div className="relative w-12 h-12 flex-shrink-0">
                    <Image src="/images/certified.png" alt="Flexible Payment" fill className="object-contain" />
                </div>
                <div>
                    <h4 className="font-bold text-[#000066] text-sm md:text-base leading-tight">Flexible Payment</h4>
                    <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-wider font-semibold">Pay with multiple credit cards</p>
                </div>
            </div>
            <div className="flex items-center space-x-4 p-4">
                <div className="relative w-12 h-12 flex-shrink-0">
                    <Image src="/images/shop.png" alt="Daily Offer" fill className="object-contain" />
                </div>
                <div>
                    <h4 className="font-bold text-[#000066] text-sm md:text-base leading-tight">Daily Offer</h4>
                    <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-wider font-semibold">If you are lucky you can get $300 coupon</p>
                </div>
            </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto">
            <div className="flex flex-col items-center mb-12">
                <span className="text-[#FFD700] font-bold tracking-[0.3em] text-sm mb-2">OUR MATERIALS</span>
                <h2 className="text-4xl md:text-5xl font-extrabold text-[#000066] text-center">Best Choice For You</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {products.map((p, i) => (
                    <ProductCard key={i} {...p} />
                ))}
            </div>
            <div className="flex justify-center mt-12">
                <button className="btn btn-outline border-[#000066] text-[#000066] hover:bg-[#000066] hover:text-white px-12 font-bold">VIEW ALL MATERIALS</button>
            </div>
        </div>
      </section>

      {/* New Arrivals Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto">
            <div className="flex flex-col items-center mb-12">
                <span className="text-gray-400 font-bold tracking-[0.3em] text-sm mb-2">LATEST RELEASES</span>
                <h2 className="text-4xl font-extrabold text-[#000066] text-center">New Arrivals</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {products.slice(0, 3).map((p, i) => (
                    <ProductCard key={i} {...p} status="NEW" />
                ))}
            </div>
        </div>
      </section>

      {/* Brand Showcase */}
      <section className="py-12 bg-gray-50 border-y overflow-hidden">
        <div className="container mx-auto">
            <div className="flex flex-wrap justify-between items-center opacity-40 grayscale hover:grayscale-0 transition-all duration-700 gap-12">
                <span className="text-3xl font-black text-[#000066] tracking-tighter">STEELCRAFT</span>
                <span className="text-3xl font-black text-[#000066] tracking-tighter uppercase italic">MiningCo</span>
                <span className="text-3xl font-bold text-[#000066] flex items-center"><span className="w-8 h-8 bg-[#000066] rounded-sm mr-2" />OREHUB</span>
                <span className="text-3xl font-black text-[#000066] tracking-tighter">INDUSTRIA</span>
                <span className="text-3xl font-black text-[#000066] tracking-tighter">METALFORGE</span>
            </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="space-y-8 fade-in">
                <div className="space-y-4">
                    <span className="text-[#000066] font-bold tracking-[0.3em] text-xs uppercase bg-blue-50 px-4 py-1 rounded-full border border-blue-100">
                        22+ YEARS EXPERIENCE
                    </span>
                    <h2 className="text-4xl md:text-5xl font-black text-[#000066] leading-tight">
                        Empowering Industry Through <span className="text-[#FFD700]">Quality Mineral Source</span>
                    </h2>
                    <p className="text-gray-500 text-lg leading-relaxed max-w-lg">
                        At Odisha Ore Hub, we are committed to providing the highest grade iron ore materials to power the global steel industry. Our strategic location and years of expertise ensure a seamless supply chain.
                    </p>
                </div>
                <div className="grid grid-cols-2 gap-6 max-w-md">
                    <div className="bg-[#000066]/5 p-6 rounded-2xl border border-blue-100/50">
                        <h3 className="text-4xl font-black text-[#000066] mb-1">99%</h3>
                        <p className="text-gray-400 font-bold uppercase text-[9px] tracking-widest leading-none">Client Satisfaction</p>
                    </div>
                    <div className="bg-[#FFD700]/5 p-6 rounded-2xl border border-yellow-100/50">
                        <h3 className="text-4xl font-black text-[#000066] mb-1">15M+</h3>
                        <p className="text-gray-400 font-bold uppercase text-[9px] tracking-widest leading-none">Tons Exported</p>
                    </div>
                </div>
                <button className="px-10 py-4 bg-[#000066] text-white rounded-full font-bold uppercase tracking-wider text-sm hover:bg-[#FFD700] hover:text-[#000066] transition-all shadow-lg hover:shadow-xl translate-y-0 hover:-translate-y-1">
                    LEARN MORE ABOUT US
                </button>
            </div>
            <div className="relative h-[650px] rounded-[2rem] overflow-hidden shadow-2xl group border-[12px] border-gray-50">
                <Image src="/images/about.png" alt="Industrial Operations" fill className="object-cover group-hover:scale-105 transition-transform duration-[2000ms]" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#000066]/80 via-transparent to-transparent" />
                <div className="absolute bottom-12 left-12 text-white max-w-xs">
                    <p className="text-5xl font-black mb-3 italic tracking-tighter opacity-20 absolute -top-10 -left-6 uppercase text-white/10">PREMIUM</p>
                    <p className="text-4xl font-black mb-2 uppercase leading-none">ORE QUALITY</p>
                    <div className="h-1 w-20 bg-[#FFD700] mb-4" />
                    <p className="text-sm font-bold text-[#FFD700] uppercase tracking-[0.2em]">CERTIFIED BY GLOBAL STANDARDS</p>
                </div>
            </div>
        </div>
      </section>

      {/* FAQ & Testimonials Section */}
      <section className="py-24 bg-gray-50 overflow-hidden">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-stretch">
            {/* FAQ Area */}
            <div className="space-y-12">
                <div>
                   <span className="text-[#FFD700] font-bold tracking-[0.3em] text-sm uppercase">Quick Answers</span>
                   <h2 className="text-4xl font-extrabold text-[#000066] mt-2">Frequently Asked Questions</h2>
                </div>
                <FAQAccordion />
            </div>

            {/* Testimonials Slider Area */}
            <TestimonialSlider />
        </div>
      </section>

      <Footer />
    </main>
  );
}
