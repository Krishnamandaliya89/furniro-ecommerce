"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Star, Minus, Plus, Share2 } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebookF, faTwitter, faLinkedinIn } from "@fortawesome/free-brands-svg-icons";

function ProductMain({ setIsCartOpen }) {
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState("L");
  const [selectedColor, setSelectedColor] = useState("gold");

  const productImages = ["/sp1.png", "/sp2.png", "/sp3.png", "/sp4.png", "/sp5.png"];
  const [mainImage, setMainImage] = useState(productImages[0]);

  return (
    <section className="bg-white py-12 px-4 md:px-16">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16">
        {/* Left: Image Gallery */}
        <div className="flex flex-col-reverse md:flex-row gap-6 lg:w-1/2">
          {/* Thumbnails */}
          <div className="flex flex-row md:flex-col gap-4 overflow-x-auto md:overflow-visible">
            {productImages.map((img, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setMainImage(img)}
                className={`w-20 h-20 rounded-xl cursor-pointer overflow-hidden border-2 transition-all ${
                  mainImage === img ? "border-[#B88E2F]" : "border-transparent bg-[#F9F1E7]"
                }`}
              >
                <img src={img} alt="Thumbnail" className="w-full h-full object-contain p-2" />
              </motion.div>
            ))}
          </div>
          {/* Main Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex-1 bg-[#F9F1E7] rounded-3xl overflow-hidden aspect-square flex items-center justify-center p-8 shadow-inner"
          >
            <motion.img 
              key={mainImage}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              src={mainImage} 
              alt="Product" 
              className="w-full h-full object-contain" 
            />
          </motion.div>
        </div>

        {/* Right: Product Details */}
        <div className="lg:w-1/2 flex flex-col gap-6">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">Asgaard Sofa</h1>
            <p className="text-2xl md:text-3xl font-bold text-gray-500 mt-4">Rs. 250,000.00</p>
            
            <div className="flex items-center gap-4 mt-6">
              <div className="flex text-yellow-400">
                {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={20} fill="currentColor" />)}
              </div>
              <div className="w-[1px] h-6 bg-gray-300" />
              <span className="text-gray-400 font-medium">5 Customer Reviews</span>
            </div>

            <p className="text-gray-600 mt-6 leading-relaxed max-w-lg">
              Setting the bar as one of the loudest speakers in its class, the Kilburn is a compact, stout-hearted hero with a well-balanced audio which boasts a clear midrange and extended highs for a sound that is both articulate and pronounced.
            </p>

            {/* Size Selector */}
            <div className="mt-8">
              <h3 className="text-gray-400 font-bold uppercase tracking-wider text-sm mb-4">Size</h3>
              <div className="flex gap-4">
                {["L", "XL", "XS"].map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold transition-all ${
                      selectedSize === size 
                        ? "bg-[#B88E2F] text-white shadow-lg" 
                        : "bg-[#F9F1E7] text-gray-900 hover:bg-[#B88E2F]/20"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Selector */}
            <div className="mt-8">
              <h3 className="text-gray-400 font-bold uppercase tracking-wider text-sm mb-4">Color</h3>
              <div className="flex gap-4">
                {[
                  { id: "purple", color: "bg-purple-500" },
                  { id: "black", color: "bg-black" },
                  { id: "gold", color: "bg-[#B88E2F]" }
                ].map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setSelectedColor(c.id)}
                    className={`w-8 h-8 rounded-full ring-offset-4 ring-2 transition-all ${
                      selectedColor === c.id ? "ring-[#B88E2F]" : "ring-transparent"
                    } ${c.color}`}
                  />
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-4 mt-12">
              <div className="flex items-center gap-6 px-6 py-4 border-2 border-gray-200 rounded-2xl">
                <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="text-gray-500 hover:text-black"><Minus size={18} /></button>
                <span className="font-bold text-xl w-4 text-center">{quantity}</span>
                <button onClick={() => setQuantity(q => q + 1)} className="text-gray-500 hover:text-black"><Plus size={18} /></button>
              </div>
              <button 
                onClick={() => setIsCartOpen(true)}
                className="flex-1 min-w-[200px] bg-white border-2 border-black text-black font-bold py-4 rounded-2xl hover:bg-black hover:text-white transition-all shadow-xl active:scale-95"
              >
                Add To Cart
              </button>
              <Link 
                href="/comparison"
                className="flex-1 min-w-[200px] border-2 border-gray-200 text-black font-bold py-4 rounded-2xl text-center hover:bg-gray-50 transition-all active:scale-95"
              >
                + Compare
              </Link>
            </div>

            <hr className="my-12 border-gray-100" />

            {/* Meta Info */}
            <div className="flex flex-col gap-4 text-gray-400 font-medium">
              <div className="flex gap-8"><span className="w-24">SKU</span> <span>: SS001</span></div>
              <div className="flex gap-8"><span className="w-24">Category</span> <span>: Sofas</span></div>
              <div className="flex gap-8"><span className="w-24">Tags</span> <span>: Sofa, Chair, Home, Shop</span></div>
              <div className="flex gap-8 items-center">
                <span className="w-24">Share</span>
                <div className="flex gap-4 text-gray-900">
                  <span>:</span>
                  <button className="p-2 bg-gray-100 rounded-full hover:bg-[#B88E2F] hover:text-white transition-all"><FontAwesomeIcon icon={faFacebookF} className="w-4 h-4" /></button>
                  <button className="p-2 bg-gray-100 rounded-full hover:bg-[#B88E2F] hover:text-white transition-all"><FontAwesomeIcon icon={faTwitter} className="w-4 h-4" /></button>
                  <button className="p-2 bg-gray-100 rounded-full hover:bg-[#B88E2F] hover:text-white transition-all"><FontAwesomeIcon icon={faLinkedinIn} className="w-4 h-4" /></button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default ProductMain;
