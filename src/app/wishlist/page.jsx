"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, ShoppingCart, Trash2, ArrowRight, ShoppingBag } from "lucide-react";
import { useWishlistStore } from "@/store/useWishlistStore";
import { useCartStore } from "@/store/useCartStore";
import Link from "next/link";
import ProductCard from "@/components/common/ProductCard";

export default function WishlistPage() {
  const { wishlist, removeFromWishlist, clearWishlist } = useWishlistStore();
  const { addToCart } = useCartStore();

  const handleAddAllToCart = () => {
    wishlist.forEach(item => addToCart(item));
    alert("All items added to cart!");
  };

  return (
    <div className="min-h-screen bg-gray-50 py-20 px-4 md:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-16">
          <div className="text-center md:text-left">
            <h1 className="text-5xl font-extrabold text-gray-900 tracking-tight mb-2">My Wishlist</h1>
            <p className="text-gray-400 font-medium italic">Items you've saved to buy later.</p>
          </div>
          
          {wishlist.length > 0 && (
            <div className="flex gap-4">
              <button 
                onClick={clearWishlist}
                className="px-8 py-4 border-2 border-gray-200 text-gray-400 font-bold rounded-2xl hover:bg-red-50 hover:text-red-500 hover:border-red-100 transition-all"
              >
                Clear All
              </button>
              <button 
                onClick={handleAddAllToCart}
                className="px-8 py-4 bg-black text-white font-bold rounded-2xl shadow-xl hover:bg-[#B88E2F] transition-all transform hover:scale-105 active:scale-95"
              >
                Add All to Cart
              </button>
            </div>
          )}
        </div>

        {wishlist.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-24 rounded-[50px] shadow-sm border-2 border-dashed border-gray-100 flex flex-col items-center justify-center text-center gap-8"
          >
            <div className="w-24 h-24 bg-[#F9F1E7] rounded-full flex items-center justify-center text-[#B88E2F]">
              <Heart size={48} />
            </div>
            <div>
              <h2 className="text-3xl font-extrabold text-gray-900">Your wishlist is empty</h2>
              <p className="text-gray-400 mt-2 font-medium">Save items you love and they will appear here!</p>
            </div>
            <Link href="/shop">
              <button className="bg-black text-white px-12 py-5 rounded-2xl font-bold text-lg shadow-2xl hover:bg-[#B88E2F] transition-all transform hover:scale-105 active:scale-95 flex items-center gap-3">
                <ShoppingBag size={22} /> Start Shopping <ArrowRight size={20} />
              </button>
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            <AnimatePresence>
              {wishlist.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="relative group"
                >
                  <ProductCard {...item} />
                  
                  {/* Remove Button for Wishlist View */}
                  <button 
                    onClick={() => removeFromWishlist(item.id)}
                    className="absolute top-4 left-4 z-40 p-3 bg-white/90 backdrop-blur-sm text-red-500 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all hover:bg-red-500 hover:text-white"
                  >
                    <Trash2 size={18} />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {/* Explore More Section */}
        {wishlist.length > 0 && (
          <div className="mt-32 pt-20 border-t border-gray-200 text-center">
            <h3 className="text-2xl font-extrabold text-gray-900 mb-4">Want more of this?</h3>
            <p className="text-gray-400 font-medium mb-10">Check out our latest arrivals and best sellers.</p>
            <Link href="/shop" className="text-[#B88E2F] font-bold text-lg hover:underline flex items-center justify-center gap-2">
              Explore Shop <ArrowRight size={20} />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
