"use client";

import React, { useState, useEffect } from 'react';
import Link from "next/link";
import ProductCard from '../common/ProductCard';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutGrid, List, SlidersHorizontal, Search, Loader2 } from 'lucide-react';
import { productService } from '@/services/api';

function Products1() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [view, setView] = useState("grid");

  const fetchProducts = async (query = "") => {
    setLoading(true);
    try {
      const data = await productService.getAll({ search: query });
      setProducts(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchProducts(searchTerm);
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm]);

  return (
    <section className='py-12 bg-white min-h-screen'>
      {/* Filter Bar */}
      <div className="bg-[#F9F1E7] py-8 px-4 md:px-16 flex flex-col lg:flex-row justify-between items-center gap-8 mb-16">
        <div className="flex flex-wrap items-center justify-center gap-8 w-full lg:w-auto">
          <div className="flex items-center gap-2 cursor-pointer hover:text-[#B88E2F] transition-colors">
            <SlidersHorizontal size={20} />
            <span className="font-bold uppercase tracking-wider text-xs">Filter</span>
          </div>
          <div className="flex items-center gap-4 border-l border-gray-300 pl-8">
            <button onClick={() => setView("grid")} className={`p-2 rounded-lg transition-all ${view === "grid" ? "bg-[#B88E2F] text-white" : "text-gray-400 hover:text-black"}`}>
                <LayoutGrid size={20} />
            </button>
            <button onClick={() => setView("list")} className={`p-2 rounded-lg transition-all ${view === "list" ? "bg-[#B88E2F] text-white" : "text-gray-400 hover:text-black"}`}>
                <List size={20} />
            </button>
          </div>
          <p className="border-l border-gray-300 pl-8 text-gray-500 font-bold text-xs uppercase tracking-widest">
            Showing {products.length} results
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative w-full max-w-md">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
                type="text" 
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full h-14 pl-14 pr-6 rounded-2xl bg-white border-2 border-transparent focus:border-[#B88E2F] outline-none transition-all font-bold shadow-sm"
            />
            {loading && <Loader2 className="absolute right-5 top-1/2 -translate-y-1/2 text-[#B88E2F] animate-spin" size={18} />}
        </div>

        <div className="flex items-center gap-8 w-full lg:w-auto justify-center">
          <div className="flex items-center gap-4">
            <span className="font-bold text-xs uppercase tracking-widest text-gray-400">Show</span>
            <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center font-bold shadow-sm">16</div>
          </div>
          <div className="flex items-center gap-4">
            <span className="font-bold text-xs uppercase tracking-widest text-gray-400">Sort</span>
            <div className="w-44 h-14 bg-white rounded-xl flex items-center px-6 font-bold shadow-sm cursor-pointer hover:border-[#B88E2F] border-2 border-transparent transition-all">Default</div>
          </div>
        </div>
      </div>

      <div className='px-4 md:px-8 max-w-7xl mx-auto'>
        {loading && products.length === 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {Array.from({ length: 8 }).map((_, i) => (
                    <div key={i} className="bg-gray-50 rounded-3xl aspect-[4/5] animate-pulse" />
                ))}
            </div>
        ) : products.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 gap-4">
                <Search size={64} strokeWidth={1} className="text-gray-300" />
                <h3 className="text-2xl font-extrabold text-gray-900">No products found</h3>
                <p className="text-gray-500 font-medium">Try adjusting your search or filters.</p>
                <button 
                    onClick={() => setSearchTerm("")}
                    className="text-[#B88E2F] font-bold hover:underline"
                >
                    Clear Search
                </button>
            </div>
        ) : (
            <div className={view === "grid" ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8" : "flex flex-col gap-8"}>
                <AnimatePresence>
                    {products.map((product, index) => (
                        <motion.div
                            key={product.id}
                            layout
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.3 }}
                        >
                            <ProductCard 
                                id={product.id}
                                name={product.name}
                                description={product.description}
                                price={product.price}
                                originalPrice={product.originalPrice}
                                image={product.image}
                                tag={product.tag}
                            />
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        )}

        {/* Pagination */}
        {products.length > 0 && (
            <div className='flex justify-center items-center gap-4 mt-20 flex-wrap pb-20'>
                <button className='w-14 h-14 bg-[#B88E2F] text-white rounded-xl font-bold hover:bg-[#A07A25] shadow-lg transition-all transform hover:scale-105 active:scale-95'>1</button>
                <button className='w-14 h-14 bg-[#F9F1E7] text-gray-900 rounded-xl font-bold hover:bg-[#B88E2F] hover:text-white transition-all transform hover:scale-105 active:scale-95'>2</button>
                <button className='w-14 h-14 bg-[#F9F1E7] text-gray-900 rounded-xl font-bold hover:bg-[#B88E2F] hover:text-white transition-all transform hover:scale-105 active:scale-95'>3</button>
                <button className='px-8 h-14 bg-[#F9F1E7] text-gray-900 rounded-xl font-bold hover:bg-[#B88E2F] hover:text-white transition-all transform hover:scale-105 active:scale-95'>Next</button>
            </div>
        )}
      </div>
    </section>
  )
}

export default Products1;