"use client";

import React from "react";
import Link from "next/link";
import { X, ShoppingBag, ShoppingCart } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCartStore } from "@/store/useCartStore";

function Cardsidebar({ isOpen, onClose }) {
  const { cart, removeFromCart, getCartTotal } = useCartStore();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-md z-[1000] cursor-pointer"
          />

          {/* Sidebar Content */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-screen w-full sm:w-[450px] bg-white z-[1001] shadow-2xl flex flex-col"
          >
            <div className="p-10 h-full flex flex-col">
              {/* Header */}
              <div className="flex justify-between items-center mb-10">
                <div className="flex items-center gap-3">
                    <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Shopping Cart</h2>
                    <ShoppingCart className="text-[#B88E2F]" size={24} />
                </div>
                <button
                  onClick={onClose}
                  className="p-2 rounded-full hover:bg-gray-100 transition-all text-gray-400 hover:text-black"
                >
                  <ShoppingBag size={28} />
                </button>
              </div>

              <div className="w-full h-0.5 bg-gray-50 mb-10" />

              {/* Cart Items */}
              <div className="flex-1 overflow-y-auto space-y-10 pr-4 custom-scrollbar">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center gap-4 text-gray-400">
                    <ShoppingCart size={64} strokeWidth={1} />
                    <p className="font-bold text-lg">Your cart is empty</p>
                    <Link 
                      href="/shop" 
                      onClick={onClose}
                      className="text-[#B88E2F] font-bold hover:underline"
                    >
                      Continue Shopping
                    </Link>
                  </div>
                ) : (
                  cart.map((item, idx) => (
                    <motion.div 
                      key={item.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="flex items-center gap-6 group relative"
                    >
                      <div className="w-28 h-28 bg-[#F9F1E7] rounded-3xl overflow-hidden flex items-center justify-center shrink-0 shadow-inner group-hover:scale-105 transition-transform duration-500">
                        <img
                          src={item.image || item.img}
                          alt={item.name}
                          className="w-[85%] h-[85%] object-contain"
                        />
                      </div>
                      <div className="flex-1 flex flex-col gap-2">
                        <h3 className="font-extrabold text-gray-900 text-lg group-hover:text-[#B88E2F] transition-colors">{item.name}</h3>
                        <div className="flex items-center gap-4">
                          <span className="text-gray-900 font-bold">{item.quantity}</span>
                          <span className="text-xs text-gray-400 font-bold uppercase">X</span>
                          <span className="text-[#B88E2F] font-extrabold text-sm">
                            {item.price}
                          </span>
                        </div>
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="p-1.5 bg-gray-100 text-gray-400 rounded-full hover:bg-rose-500 hover:text-white transition-all shadow-sm"
                      >
                        <X size={14} />
                      </button>
                    </motion.div>
                  ))
                )}
              </div>

              {/* Footer */}
              {cart.length > 0 && (
                <div className="mt-auto pt-10 bg-white">
                  <div className="flex justify-between items-center mb-8">
                    <span className="text-gray-900 font-extrabold text-lg">Subtotal</span>
                    <span className="text-[#B88E2F] font-extrabold text-xl">
                      Rs. {getCartTotal().toLocaleString()}
                    </span>
                  </div>

                  <div className="w-full h-0.5 bg-gray-50 mb-10" />

                  <div className="grid grid-cols-3 gap-4">
                    <Link
                      href="/cart"
                      onClick={onClose}
                      className="flex items-center justify-center border-2 border-black rounded-2xl py-3 text-xs font-extrabold text-black hover:bg-black hover:text-white transition-all shadow-lg active:scale-95"
                    >
                      Cart
                    </Link>
                    <Link
                      href="/checkout"
                      onClick={onClose}
                      className="flex items-center justify-center border-2 border-black rounded-2xl py-3 text-xs font-extrabold text-black hover:bg-black hover:text-white transition-all shadow-lg active:scale-95"
                    >
                      Checkout
                    </Link>
                    <Link
                      href="/comparison"
                      onClick={onClose}
                      className="flex items-center justify-center border-2 border-black rounded-2xl py-3 text-xs font-extrabold text-black hover:bg-black hover:text-white transition-all shadow-lg active:scale-95"
                    >
                      Comparison
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default Cardsidebar;
