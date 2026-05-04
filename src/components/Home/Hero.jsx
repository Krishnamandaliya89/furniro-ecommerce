"use client";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

function Hero() {
  return (
    <section className="relative w-full min-h-[600px] md:min-h-[850px] flex items-center overflow-hidden">
      {/* Background Image with slight scale animation */}
      <motion.div 
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="absolute inset-0 w-full h-full"
      >
        <Image 
          src="/Hero.img.jpg" 
          alt="Hero Background"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        {/* Subtle overlay for better text readability */}
        <div className="absolute inset-0 bg-black/5" />
      </motion.div>

      {/* Hero Content Box */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-end">
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="bg-[#FFF3E3] p-8 md:p-16 max-w-xl w-full rounded-lg shadow-2xl backdrop-blur-sm bg-opacity-95"
        >
          <motion.h3 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="text-sm md:text-base font-semibold tracking-[4px] text-[#333333] uppercase"
          >
            New Arrival
          </motion.h3>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="text-[#B88E2F] text-4xl md:text-[56px] font-bold leading-tight md:leading-[65px] mt-4 mb-6"
          >
            Discover Our<br /> New Collection
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="text-gray-700 text-base md:text-lg mb-10 font-medium leading-relaxed"
          >
            Elevate your living space with our curated collection of modern, sustainable furniture. Timeless designs for the modern home.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 1.1 }}
          >
            <Link href="/shop">
              <button className="bg-[#B88E2F] text-white w-full sm:w-[222px] h-[74px] font-bold uppercase tracking-wider hover:bg-[#A07A25] transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg">
                Buy Now
              </button>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;