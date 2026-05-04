"use client";

import React from "react";
import Link from "next/link";
import ProductCard from "../common/ProductCard";
import { motion } from "framer-motion";

const relatedProducts = [
  { id: 1, name: 'Syltherine', description: 'Stylish cafe chair', price: '2.500.000', originalPrice: '3.500.000', image: '/p1.png', tag: '-30%' },
  { id: 2, name: 'Leviosa', description: 'Comfortable Sofa', price: '2.500.000', originalPrice: null, image: '/p2.png', tag: null },
  { id: 3, name: 'Lolito', description: 'Luxury Big sofa', price: '7.000.000', originalPrice: '14.000.000', image: '/p3.jpg', tag: '-50%' },
  { id: 4, name: 'Respira', description: 'Cool Lamp Table', price: '500.000', originalPrice: null, image: '/p4.png', tag: 'New' },
];

function Relatedproduct() {
  return (
    <section className="py-24 bg-white px-4 md:px-16 border-t border-gray-50">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight">Related Products</h2>
          <div className="w-16 h-1 bg-[#B88E2F] mx-auto mt-4 rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {relatedProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Link href="/singleproduct" className="block">
                <ProductCard 
                  name={product.name}
                  description={product.description}
                  price={product.price}
                  originalPrice={product.originalPrice}
                  image={product.image}
                  tag={product.tag}
                />
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link href="/shop">
            <button className="px-12 py-4 border-2 border-[#B88E2F] text-[#B88E2F] font-bold rounded-xl hover:bg-[#B88E2F] hover:text-white transition-all transform hover:scale-105 active:scale-95">
              Show More
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Relatedproduct;
