"use client";

import Link from 'next/link';
import React from 'react';
import { ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

function Breadcrumb({ productName = "Asgaard sofa" }) {
  return (
    <motion.section 
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className='bg-[#F9F1E7] w-full py-8 px-4 md:px-24 flex items-center'
    >
      <nav className='flex items-center gap-2 md:gap-6 text-sm md:text-base font-bold'>
        <Link href="/" className="text-gray-400 hover:text-[#B88E2F] transition-colors">Home</Link>
        <ChevronRight size={18} className="text-gray-900" />
        <Link href="/shop" className="text-gray-400 hover:text-[#B88E2F] transition-colors">Shop</Link>
        <ChevronRight size={18} className="text-gray-900" />
        <div className="w-[1px] h-8 bg-gray-400 mx-2 hidden md:block" />
        <span className='text-gray-900 font-bold'>{productName}</span>
      </nav>
    </motion.section>
  );
}

export default Breadcrumb;