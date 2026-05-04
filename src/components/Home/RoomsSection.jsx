"use client";

import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

function RoomsSection() {
    const images = [
        {
            img: "/br1.png",
            title: "Inner Peace",
            category: "01 — Bed Room"
        },
        {
            img: "/br2.png",
            title: "Minimal Room",
            category: "02 — Living Room"
        },
        {
            img: "/br3.png",
            title: "Modern Setup",
            category: "03 — Office"
        }
    ];

    const [currentIndex, setCurrentIndex] = useState(0);

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    };

    return (
        <section className="bg-[#FCF8F3] py-24 px-4 overflow-hidden relative">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
                {/* Text Content */}
                <motion.div 
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="lg:w-1/3 text-center lg:text-left z-10"
                >
                    <h2 className="font-extrabold text-4xl md:text-5xl text-gray-900 leading-tight">
                        50+ Beautiful rooms inspiration
                    </h2>
                    <p className="mt-6 text-gray-500 text-lg leading-relaxed font-medium">
                        Our designer already made a lot of beautiful prototypes of rooms that inspire you.
                    </p>
                    <button className="bg-[#B88E2F] text-white px-10 py-5 mt-10 font-extrabold rounded-xl shadow-xl hover:bg-[#A07A25] transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-[#B88E2F]/20">
                        Explore More
                    </button>
                </motion.div>

                {/* Carousel Content */}
                <div className="lg:w-2/3 relative flex flex-col md:flex-row gap-6 items-center w-full">
                    {/* Main Active Image */}
                    <div className="relative flex-shrink-0 w-full md:w-[400px] h-[580px] group overflow-hidden rounded-3xl shadow-2xl">
                        <AnimatePresence mode="wait">
                            <motion.img 
                                key={currentIndex}
                                src={images[currentIndex].img} 
                                initial={{ opacity: 0, scale: 1.1 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.7, ease: "anticipate" }}
                                className="object-cover w-full h-full" 
                            />
                        </AnimatePresence>
                        
                        {/* Caption Box */}
                        <motion.div 
                            key={`caption-${currentIndex}`}
                            initial={{ x: -20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: 0.3 }}
                            className="absolute bottom-10 left-10 bg-white/70 backdrop-blur-xl p-8 rounded-2xl shadow-2xl border border-white/50"
                        >
                            <p className="text-sm font-bold text-gray-500 tracking-[0.2em] uppercase">{images[currentIndex].category}</p>
                            <h3 className="text-3xl font-extrabold text-gray-900 mt-2">{images[currentIndex].title}</h3>
                            
                            <div className="absolute -right-14 bottom-0 bg-[#B88E2F] p-4 text-white shadow-xl cursor-pointer hover:bg-[#A07A25] transition-all transform hover:translate-x-1">
                                <ArrowRight size={24} />
                            </div>
                        </motion.div>
                    </div>

                    {/* Secondary Images (Desktop peek) */}
                    <div className="hidden md:flex gap-6 items-center flex-1 overflow-hidden h-[480px]">
                        {[1, 2].map((offset) => {
                            const idx = (currentIndex + offset) % images.length;
                            return (
                                <motion.div 
                                    key={`next-${idx}`}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.5 }}
                                    className="flex-shrink-0 w-[370px] h-full rounded-3xl overflow-hidden shadow-xl"
                                >
                                    <img src={images[idx].img} className="object-cover w-full h-full opacity-40 hover:opacity-100 transition-all duration-700 hover:scale-110" />
                                </motion.div>
                            );
                        })}
                    </div>

                    {/* Controls */}
                    <div className="absolute top-1/2 -translate-y-1/2 left-4 md:-left-8 z-20">
                        <button 
                            onClick={prevSlide}
                            className="w-14 h-14 rounded-full bg-white shadow-2xl flex items-center justify-center text-[#B88E2F] hover:bg-[#B88E2F] hover:text-white transition-all duration-300 transform active:scale-90 border border-gray-100"
                        >
                            <ChevronLeft size={28} />
                        </button>
                    </div>
                    <div className="absolute top-1/2 -translate-y-1/2 right-4 md:right-4 lg:-right-4 z-20">
                        <button 
                            onClick={nextSlide}
                            className="w-14 h-14 rounded-full bg-white shadow-2xl flex items-center justify-center text-[#B88E2F] hover:bg-[#B88E2F] hover:text-white transition-all duration-300 transform active:scale-90 border border-gray-100"
                        >
                            <ChevronRight size={28} />
                        </button>
                    </div>

                    {/* Pagination Dots */}
                    <div className="absolute -bottom-10 left-0 md:left-auto md:right-10 flex gap-4">
                        {images.map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setCurrentIndex(i)}
                                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                                    i === currentIndex ? "bg-[#B88E2F] w-10" : "bg-gray-300 hover:bg-gray-400"
                                }`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default RoomsSection;