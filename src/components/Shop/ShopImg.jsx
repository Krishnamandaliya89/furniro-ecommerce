"use client";

import Link from 'next/link';
import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

function ShopImg({ title = "Shop" }) {
    return (
        <section className='relative w-full h-[316px] overflow-hidden'>
            {/* Background Image with Overlay */}
            <div className='absolute inset-0'>
                <img 
                    src='/s1.jpg' 
                    alt="Shop Background"
                    className='w-full h-full object-cover blur-[1px]' 
                />
                <div className='absolute inset-0 bg-white/30 backdrop-blur-[2px]' />
            </div>

            {/* Content */}
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className='relative h-full flex flex-col items-center justify-center text-gray-900'
            >
                <motion.img 
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    src="/icon.png" 
                    alt="Icon" 
                    className="w-12 h-12 mb-2"
                />
                <h1 className='text-5xl font-extrabold tracking-tight'>{title}</h1>
                <nav className='flex items-center gap-2 mt-4 text-sm md:text-base font-bold'>
                    <Link href='/' className='hover:text-[#B88E2F] transition-colors'>Home</Link>
                    <ChevronRight size={16} className="text-gray-400" />
                    <span className='text-gray-600'>{title}</span>
                </nav>
            </motion.div>
        </section>
    );
}

export default ShopImg;