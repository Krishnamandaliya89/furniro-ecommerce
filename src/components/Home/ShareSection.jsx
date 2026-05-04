"use client";

import React from 'react';
import { motion } from 'framer-motion';

function ShareSection() {
    const images = [
        { src: "/ff1.png", style: "w-[274px] h-[382px] left-0 top-[50px]" },
        { src: "/ff2.png", style: "w-[451px] h-[312px] left-[290px] top-[120px]" },
        { src: "/ff3.png", style: "w-[381px] h-[323px] left-0 top-[448px]" },
        { src: "/ff4.png", style: "w-[344px] h-[242px] left-[397px] top-[448px]" },
        { src: "/ff5.png", style: "w-[295px] h-[392px] left-[757px] top-[194px]" },
        { src: "/ff6.png", style: "w-[290px] h-[348px] left-[1068px] top-[125px]" },
        { src: "/ff8.png", style: "w-[425px] h-[433px] left-[1374px] top-[40px]" },
        { src: "/ff7.png", style: "w-[178px] h-[242px] left-[1068px] top-[489px]" },
        { src: "/ff9.png", style: "w-[258px] h-[196px] left-[1262px] top-[489px]" },
    ];

    return (
        <section className="w-full bg-white pt-24 pb-16 overflow-hidden">
            <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="w-full text-center mb-12 relative z-10"
            >
                <p className="font-semibold text-lg md:text-xl text-[#616161]">Share your setup with</p>
                <h2 className="text-3xl md:text-[48px] font-extrabold mt-2 text-[#3A3A3A] leading-tight tracking-tight">#FuniroFurniture</h2>
            </motion.div>

            <div className="relative w-full h-[780px]">
                <div className="absolute left-1/2 -translate-x-1/2 w-[1799px] h-[780px]">
                    {images.map((img, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ 
                                scale: 1.05, 
                                zIndex: 50,
                                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)"
                            }}
                            className={`absolute ${img.style} overflow-hidden rounded-lg transition-shadow duration-300`}
                        >
                            <img 
                                src={img.src} 
                                alt={`Setup ${index + 1}`} 
                                className="w-full h-full object-cover transition-transform duration-700 hover:scale-110" 
                            />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default ShareSection;