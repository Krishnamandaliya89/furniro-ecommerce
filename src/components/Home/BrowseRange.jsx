"use client";

import { motion } from "framer-motion";

function BrowseRange() {
    const categories = [
        { name: "Dining", img: "/img-1.png" },
        { name: "Living", img: "/img-2.png" },
        { name: "Bedroom", img: "/img-3.png" },
    ];

    return (
        <section className="bg-white py-24 px-4">
            <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-center mb-16"
            >
                <h2 className="font-extrabold text-gray-900 text-3xl md:text-4xl tracking-tight">Browse The Range</h2>
                <p className="text-gray-500 mt-4 text-lg max-w-2xl mx-auto">Discover beautiful furniture for every corner of your home, curated for style and comfort.</p>
            </motion.div>

            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                {categories.map((cat, index) => (
                    <motion.div 
                        key={cat.name}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        whileHover={{ y: -10 }}
                        className="text-center group cursor-pointer"
                    >
                        <div className="relative aspect-[3/4] overflow-hidden rounded-2xl shadow-lg transition-all duration-500 group-hover:shadow-2xl">
                            <img 
                                src={cat.img} 
                                alt={cat.name} 
                                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" 
                            />
                        </div>
                        <h3 className="text-2xl font-bold mt-6 text-gray-900 group-hover:text-[#B88E2F] transition-colors duration-300">
                            {cat.name}
                        </h3>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}

export default BrowseRange;