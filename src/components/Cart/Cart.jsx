"use client";

import { Trash2, ShoppingCart } from "lucide-react";
import Link from "next/link";
import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCartStore } from "@/store/useCartStore";

function Cart() {
  const { cart, removeFromCart, updateQuantity, getCartTotal } = useCartStore();

  const calculateSubtotal = (price, quantity) => {
    const numPrice = parseFloat(price.replace(/[^\d.]/g, ''));
    return (numPrice * quantity).toLocaleString();
  };

  return (
    <section className="bg-white py-24 px-4 md:px-8 min-h-[60vh]">
      <div className="max-w-7xl mx-auto">
        {cart.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-20 gap-6"
          >
            <div className="w-24 h-24 bg-[#F9F1E7] rounded-full flex items-center justify-center text-[#B88E2F]">
              <ShoppingCart size={48} />
            </div>
            <h2 className="text-3xl font-extrabold text-gray-900">Your cart is empty</h2>
            <p className="text-gray-500 font-medium">Looks like you haven't added anything to your cart yet.</p>
            <Link href="/shop">
              <button className="bg-[#B88E2F] text-white px-10 py-4 rounded-xl font-bold shadow-xl hover:bg-[#A07A25] transition-all transform hover:scale-105 active:scale-95">
                Start Shopping
              </button>
            </Link>
          </motion.div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-16">
            {/* Left: Product Table */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex-1"
            >
              <div className="hidden md:grid grid-cols-6 bg-[#F9F1E7] py-6 px-10 rounded-xl font-bold text-gray-900 mb-8">
                <span className="col-span-2">Product</span>
                <span>Price</span>
                <span className="text-center">Quantity</span>
                <span>Subtotal</span>
                <span />
              </div>

              <div className="flex flex-col gap-4">
                <AnimatePresence>
                  {cart.map((item) => (
                    <motion.div 
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      whileHover={{ x: 10 }}
                      className="grid grid-cols-1 md:grid-cols-6 gap-6 items-center px-4 md:px-10 py-6 border-b border-gray-50 group transition-all"
                    >
                      <div className="flex items-center gap-6 col-span-2">
                        <div className="w-24 h-24 bg-[#F9F1E7] rounded-2xl flex-shrink-0 flex items-center justify-center p-2 shadow-inner">
                          <img src={item.image || item.img} alt={item.name} className="w-full h-full object-contain" />
                        </div>
                        <span className="font-bold text-gray-900 group-hover:text-[#B88E2F] transition-colors text-lg">{item.name}</span>
                      </div>

                      <div className="flex md:block items-center justify-between">
                        <span className="md:hidden font-bold text-gray-400">Price:</span>
                        <span className="font-bold text-gray-400">{item.price}</span>
                      </div>

                      <div className="flex md:justify-center items-center justify-between">
                        <span className="md:hidden font-bold text-gray-400">Quantity:</span>
                        <input
                          type="number"
                          value={item.quantity}
                          onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
                          min="1"
                          className="w-12 h-12 border-2 border-gray-100 rounded-xl text-center font-bold focus:border-[#B88E2F] outline-none transition-all"
                        />
                      </div>

                      <div className="flex md:block items-center justify-between">
                        <span className="md:hidden font-bold text-gray-400">Subtotal:</span>
                        <span className="font-bold text-gray-900">Rs. {calculateSubtotal(item.price, item.quantity)}</span>
                      </div>

                      <div className="flex justify-end">
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="p-3 text-[#B88E2F] hover:bg-rose-50 hover:text-rose-500 rounded-xl transition-all active:scale-90"
                        >
                          <Trash2 size={22} />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Right: Cart Totals */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:w-[400px]"
            >
              <div className="bg-[#F9F1E7] p-12 rounded-3xl shadow-inner border border-gray-100 sticky top-32">
                <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-12 tracking-tight">
                  Cart Totals
                </h2>
                
                <div className="flex flex-col gap-8">
                  <div className="flex justify-between items-center text-lg">
                    <span className="font-bold text-gray-900">Subtotal</span>
                    <span className="font-medium text-gray-400">Rs. {getCartTotal().toLocaleString()}</span>
                  </div>
                  
                  <div className="flex justify-between items-center text-xl">
                    <span className="font-bold text-gray-900">Total</span>
                    <span className="text-2xl font-extrabold text-[#B88E2F]">Rs. {getCartTotal().toLocaleString()}</span>
                  </div>

                  <Link href="/checkout" className="block mt-6">
                    <button className="w-full h-16 border-2 border-black text-black font-extrabold text-xl rounded-2xl hover:bg-black hover:text-white transition-all shadow-xl active:scale-95 transform">
                      Check Out
                    </button>
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}

export default Cart;
