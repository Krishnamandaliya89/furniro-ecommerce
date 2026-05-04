"use client";

import React, { useState, useEffect } from "react";
import { useComparisonStore } from "@/store/useComparisonStore";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeftRight, X, ChevronRight, LayoutGrid } from "lucide-react";
import Link from "next/link";

export default function ComparisonTray() {
  const { comparisonList, removeFromComparison } = useComparisonStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || comparisonList.length === 0) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] w-full max-w-4xl px-4"
      >
        <div className="bg-white/80 backdrop-blur-2xl border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.2)] rounded-[32px] p-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-4 border-r border-gray-100 pr-8 hidden md:flex">
             <div className="w-12 h-12 bg-black text-white rounded-2xl flex items-center justify-center">
                <ArrowLeftRight size={24} />
             </div>
             <div>
                <p className="text-sm font-extrabold text-gray-900 leading-tight">Compare Products</p>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{comparisonList.length} Items Selected</p>
             </div>
          </div>

          <div className="flex items-center gap-4 flex-1 overflow-x-auto no-scrollbar">
            {comparisonList.map((product) => (
              <div key={product.id} className="relative group shrink-0">
                <div className="w-16 h-16 rounded-2xl overflow-hidden border border-gray-100 shadow-sm group-hover:shadow-md transition-all">
                  <img src={product.image} className="w-full h-full object-cover" />
                </div>
                <button 
                  onClick={() => removeFromComparison(product.id)}
                  className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center shadow-lg transform scale-0 group-hover:scale-100 transition-transform"
                >
                  <X size={12} />
                </button>
              </div>
            ))}
            {comparisonList.length < 4 && (
                <div className="w-16 h-16 rounded-2xl border-2 border-dashed border-gray-100 flex items-center justify-center text-gray-200">
                    <LayoutGrid size={24} />
                </div>
            )}
          </div>

          <div className="flex items-center gap-4 w-full md:w-auto">
             <Link 
                href="/comparison"
                className="flex-1 md:w-48 h-14 bg-[#B88E2F] text-white rounded-2xl font-bold flex items-center justify-center gap-2 shadow-xl hover:bg-black transition-all transform active:scale-95"
             >
                Compare Now <ChevronRight size={20} />
             </Link>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
