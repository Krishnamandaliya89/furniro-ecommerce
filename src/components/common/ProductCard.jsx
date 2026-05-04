"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Share2, ArrowLeftRight, Heart, ShoppingCart } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';
import { useWishlistStore } from '@/store/useWishlistStore';
import { useComparisonStore } from '@/store/useComparisonStore';

function ProductCard({ id, name, description, price, originalPrice, image, tag }) {
  const addToCart = useCartStore((state) => state.addToCart);
  const { toggleWishlist, isInWishlist } = useWishlistStore();
  const { addToComparison } = useComparisonStore();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({ id: id || name, name, price, image, description });
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist({ id: id || name, name, price, image, description, tag });
  };

  const handleCompare = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToComparison({ id: id || name, name, price, image, description, originalPrice, tag });
  };

  const isLiked = isInWishlist(id || name);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.4 }}
      className='bg-white group relative overflow-hidden flex flex-col h-full rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100'
    >
      {/* Dynamic Tag */}
      {tag && (
        <div className={`absolute top-4 right-4 h-12 w-12 rounded-full flex items-center justify-center text-[13px] font-bold text-white z-30 shadow-lg ${
          tag === 'New' ? 'bg-emerald-500' : 'bg-rose-500'
        }`}>
          {tag}
        </div>
      )}
      
      {/* Product Image Area (Clickable) */}
      <Link href={`/shop/${id || name}`} className='relative w-full aspect-[4/5] overflow-hidden block'>
        <Image 
          src={image} 
          alt={name}
          fill
          className='object-cover transition-transform duration-700 group-hover:scale-110'
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
        />
        
        {/* Hover Overlay */}
        <div className='absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-center gap-4 z-20 backdrop-blur-[2px]'>
          <button 
            onClick={handleAddToCart}
            className='w-[190px] h-[48px] bg-white text-[#B88E2F] font-bold rounded-lg shadow-xl hover:bg-[#B88E2F] hover:text-white transition-all duration-300 transform translate-y-4 group-hover:translate-y-0'
          >
            Add to Cart
          </button>
          
          <div className='flex gap-6 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100 transform translate-y-4 group-hover:translate-y-0'>
            <button 
              onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
              className='flex items-center gap-2 text-white hover:text-[#B88E2F] font-semibold text-sm transition-colors'
            >
              <Share2 size={18} /> Share
            </button>
            <button 
                onClick={handleCompare}
                className='flex items-center gap-2 text-white hover:text-[#B88E2F] font-semibold text-sm transition-colors'
            >
              <ArrowLeftRight size={18} /> Compare
            </button>
            <button 
                onClick={handleToggleWishlist}
                className={`flex items-center gap-2 font-semibold text-sm transition-colors ${isLiked ? 'text-[#B88E2F]' : 'text-white hover:text-[#B88E2F]'}`}
            >
              <Heart size={18} fill={isLiked ? "currentColor" : "none"} /> {isLiked ? 'Liked' : 'Like'}
            </button>
          </div>
        </div>
      </Link>

      {/* Product Info (Title is Clickable) */}
      <div className='p-6 flex flex-col flex-1 bg-white'>
        <Link href={`/shop/${id || name}`}>
            <h3 className='text-xl font-bold text-gray-900 group-hover:text-[#B88E2F] transition-colors duration-300'>{name}</h3>
        </Link>
        <p className='text-gray-500 text-sm mt-2 line-clamp-2 flex-1 leading-relaxed'>{description}</p>
        
        <div className='flex items-center justify-between mt-6'>
          <div className='flex flex-col'>
            <span className='text-xl font-extrabold text-gray-900'>Rp {price}</span>
            {originalPrice && (
              <span className='text-gray-400 line-through text-sm font-medium'>Rp {originalPrice}</span>
            )}
          </div>
          <motion.button 
            onClick={handleAddToCart}
            whileTap={{ scale: 0.9 }}
            className='p-2 rounded-full bg-gray-50 text-gray-400 hover:bg-[#B88E2F]/10 hover:text-[#B88E2F] transition-all duration-300'
          >
            <ShoppingCart size={20} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

export default ProductCard;
