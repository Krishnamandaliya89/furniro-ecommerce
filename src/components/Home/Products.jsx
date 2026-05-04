"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import ProductCard from "../common/ProductCard";
import { motion } from "framer-motion";
import { productService } from "@/services/api";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await productService.getAll();
        setProducts(data);
      } catch (error) {
        console.error("Failed to fetch products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <section className="py-24 bg-white px-4 md:px-8">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl text-gray-900 font-extrabold tracking-tight">Our Products</h2>
        <div className="w-24 h-1 bg-[#B88E2F] mx-auto mt-4 rounded-full" />
      </motion.div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
        {loading ? (
          // Skeleton Loader
          Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="bg-gray-100 rounded-2xl aspect-[4/6] animate-pulse relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full animate-[shimmer_2s_infinite]" />
            </div>
          ))
        ) : (
          products.map((product) => (
            <div key={product.id}>
              <ProductCard 
                id={product.id}
                name={product.name}
                description={product.description}
                price={product.price}
                originalPrice={product.originalPrice}
                image={product.image}
                tag={product.tag}
              />
            </div>
          ))
        )}
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
        className="mt-16 text-center"
      >
        <Link href="/shop">
          <button className="px-12 py-4 border-2 border-[#B88E2F] text-[#B88E2F] font-bold text-lg rounded-xl hover:bg-[#B88E2F] hover:text-white transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg shadow-[#B88E2F]/10">
            Show More
          </button>
        </Link>
      </motion.div>
    </section>
  );
}

export default Products;
