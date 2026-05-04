"use client";

import { CircleCheck, Headset, Trophy, Truck } from 'lucide-react';
import React from 'react';
import { motion } from 'framer-motion';

function Features() {
    const features = [
        { icon: Trophy, title: "High Quality", desc: "crafted from top materials" },
        { icon: CircleCheck, title: "Warranty Protection", desc: "Over 2 years" },
        { icon: Truck, title: "Free Shipping", desc: "Order over 150$" },
        { icon: Headset, title: "24 / 7 Support", desc: "Dedicated Support" },
    ];

    return (
        <section className='py-20 bg-[#FAF3EA]'>
            <div className='max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12'>
                {features.map((f, idx) => (
                    <motion.div 
                        key={idx}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: idx * 0.1 }}
                        className='flex items-center gap-4 group'
                    >
                        <div className="text-gray-900 group-hover:scale-110 transition-transform duration-300">
                            <f.icon size={50} strokeWidth={1.5} />
                        </div>
                        <div className='flex flex-col'>
                            <h2 className='font-bold text-gray-900 text-xl tracking-tight'>{f.title}</h2>
                            <p className='text-gray-500 font-medium'>{f.desc}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}

export default Features;