"use client";

import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import { 
  Star, Heart, Share2, ArrowLeftRight, Minus, Plus, 
  ShoppingCart, Shield, Truck, RotateCcw, ChevronRight
} from "lucide-react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook, faTwitter, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { motion, AnimatePresence } from "framer-motion";
import { useCartStore } from "@/store/useCartStore";
import { useWishlistStore } from "@/store/useWishlistStore";
import { useComparisonStore } from "@/store/useComparisonStore";
import ProductCard from "@/components/common/ProductCard";
import Link from "next/link";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");

  const { addToCart } = useCartStore();
  const { toggleWishlist, isInWishlist } = useWishlistStore();
  const { addToComparison } = useComparisonStore();

  useEffect(() => {
    const fetchProductData = async () => {
      try {
        const res = await fetch("/api/products");
        const allProducts = await res.json();
        const found = allProducts.find(p => p.id === id);
        setProduct(found);
        
        if (found) {
          const related = allProducts
            .filter(p => p.category === found.category && p.id !== id)
            .slice(0, 4);
          setRelatedProducts(related);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProductData();
  }, [id]);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-[#B88E2F] border-t-transparent rounded-full animate-spin" />
    </div>
  );

  if (!product) return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6">
        <h2 className="text-3xl font-bold text-gray-900">Product not found</h2>
        <Link href="/shop" className="bg-[#B88E2F] text-white px-8 py-3 rounded-xl font-bold">Back to Shop</Link>
    </div>
  );

  const isLiked = isInWishlist(product.id);

  return (
    <div className="bg-white">
      {/* Breadcrumb */}
      <div className="bg-[#F9F1E7] py-8 px-4 md:px-16">
        <div className="max-w-7xl mx-auto flex items-center gap-4 text-sm font-medium text-gray-400">
            <Link href="/" className="hover:text-black">Home</Link>
            <ChevronRight size={14} />
            <Link href="/shop" className="hover:text-black">Shop</Link>
            <ChevronRight size={14} />
            <div className="w-px h-6 bg-gray-300 mx-2" />
            <span className="text-black font-bold">{product.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto py-16 px-4 md:px-16 grid grid-cols-1 lg:grid-cols-2 gap-20">
        
        {/* Product Images */}
        <div className="flex flex-col md:flex-row gap-8">
            <div className="hidden md:flex flex-col gap-8 w-20">
                {[1, 2, 3, 4].map(i => (
                    <div key={i} className="aspect-square bg-[#F9F1E7] rounded-xl overflow-hidden cursor-pointer hover:border-2 border-[#B88E2F] transition-all">
                        <img src={product.image} className="w-full h-full object-cover" />
                    </div>
                ))}
            </div>
            <div className="flex-1 bg-[#F9F1E7] rounded-[40px] overflow-hidden aspect-square relative shadow-inner">
                <motion.img 
                    layoutId={`product-image-${product.id}`}
                    src={product.image} 
                    className="w-full h-full object-cover" 
                />
                {product.tag && (
                    <div className="absolute top-8 right-8 bg-rose-500 text-white px-6 py-2 rounded-full font-bold shadow-lg">
                        {product.tag}
                    </div>
                )}
            </div>
        </div>

        {/* Product Info */}
        <div className="flex flex-col">
            <h1 className="text-5xl font-black text-gray-900 mb-4 tracking-tighter">{product.name}</h1>
            <p className="text-2xl font-bold text-gray-400 mb-6">Rs. {product.price}</p>
            
            <div className="flex items-center gap-6 mb-8">
                <div className="flex text-yellow-400">
                    {[1, 2, 3, 4, 5].map(i => <Star key={i} size={18} fill="currentColor" />)}
                </div>
                <div className="w-px h-6 bg-gray-200" />
                <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">5 Customer Reviews</span>
            </div>

            <p className="text-gray-500 text-lg leading-relaxed mb-10">
                {product.description}. Crafted with premium materials to ensure durability and style. Perfect for modern minimalist homes.
            </p>

            <div className="flex flex-col gap-4 mb-12">
                <span className="text-sm font-black text-gray-400 uppercase tracking-[0.2em]">Size</span>
                <div className="flex gap-4">
                    {["L", "XL", "XS"].map(s => (
                        <button key={s} className="w-10 h-10 rounded-lg bg-[#F9F1E7] font-bold text-xs hover:bg-[#B88E2F] hover:text-white transition-all">{s}</button>
                    ))}
                </div>
            </div>

            <div className="flex flex-col gap-4 mb-12">
                <span className="text-sm font-black text-gray-400 uppercase tracking-[0.2em]">Color</span>
                <div className="flex gap-4">
                    {["#816DFA", "#000000", "#B88E2F"].map(c => (
                        <button key={c} className="w-10 h-10 rounded-full border-4 border-white shadow-md" style={{ backgroundColor: c }} />
                    ))}
                </div>
            </div>

            <div className="flex flex-wrap gap-6 border-b border-gray-100 pb-12 mb-12">
                <div className="flex items-center border-2 border-gray-100 rounded-2xl p-2 h-16">
                    <button 
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="w-12 h-full flex items-center justify-center hover:text-[#B88E2F]"
                    >
                        <Minus size={18} />
                    </button>
                    <span className="w-12 text-center font-bold text-lg">{quantity}</span>
                    <button 
                        onClick={() => setQuantity(quantity + 1)}
                        className="w-12 h-full flex items-center justify-center hover:text-[#B88E2F]"
                    >
                        <Plus size={18} />
                    </button>
                </div>
                <button 
                    onClick={() => addToCart({ ...product, quantity })}
                    className="flex-1 h-16 border-2 border-black rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-black hover:text-white transition-all shadow-xl"
                >
                    Add To Cart
                </button>
                <button 
                    onClick={() => addToComparison(product)}
                    className="flex-1 h-16 border-2 border-black rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-black hover:text-white transition-all"
                >
                    + Compare
                </button>
            </div>

            <div className="flex flex-col gap-4 border-t border-gray-100 pt-12 text-gray-400 font-medium">
                <div className="grid grid-cols-[100px_1fr] items-center gap-4">
                    <span>SKU</span>
                    <span className="text-gray-900 font-bold">:  SS001</span>
                </div>
                <div className="grid grid-cols-[100px_1fr] items-center gap-4">
                    <span>Category</span>
                    <span className="text-gray-900 font-bold">:  {product.category}</span>
                </div>
                <div className="grid grid-cols-[100px_1fr] items-center gap-4">
                    <span>Tags</span>
                    <span className="text-gray-900 font-bold">:  Sofa, Chair, Home, Shop</span>
                </div>
                <div className="grid grid-cols-[100px_1fr] items-center gap-4">
                    <span>Share</span>
                    <div className="flex items-center gap-6 text-black">
                        <span>:</span>
                        <div className="flex gap-6">
                            <a href="#" className="hover:text-[#B88E2F] transition-colors"><FontAwesomeIcon icon={faFacebook} size="lg" /></a>
                            <a href="#" className="hover:text-[#B88E2F] transition-colors"><FontAwesomeIcon icon={faLinkedin} size="lg" /></a>
                            <a href="#" className="hover:text-[#B88E2F] transition-colors"><FontAwesomeIcon icon={faTwitter} size="lg" /></a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </div>

      {/* Tabs Section */}
      <div className="border-t border-gray-100 py-20 px-4 md:px-16">
        <div className="max-w-7xl mx-auto">
            <div className="flex justify-center gap-20 mb-12">
                {["description", "additional", "reviews"].map(tab => (
                    <button 
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`text-2xl font-bold capitalize pb-2 border-b-4 transition-all ${activeTab === tab ? 'border-[#B88E2F] text-black' : 'border-transparent text-gray-300'}`}
                    >
                        {tab} {tab === 'reviews' && '(5)'}
                    </button>
                ))}
            </div>
            <div className="max-w-4xl mx-auto">
                <AnimatePresence mode="wait">
                    <motion.div 
                        key={activeTab}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="text-gray-400 text-lg leading-relaxed text-center"
                    >
                        {activeTab === "description" && (
                            <div className="flex flex-col gap-8">
                                <p>Embodying the raw, wayward spirit of rock ‘n’ roll, the {product.name} integrates the soul of high-end furniture with the comfort of a luxury hotel. Designed for those who appreciate the finer things in life without compromising on character.</p>
                                <p>Weighing in under {product.weight || '30kg'}, the {product.name} is as easy to move as it is to admire. Every stitch is hand-finished by master craftsmen who have spent decades perfecting their trade.</p>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
                                    <div className="aspect-[1.5/1] bg-[#F9F1E7] rounded-3xl overflow-hidden">
                                        <img src={product.image} className="w-full h-full object-cover grayscale" />
                                    </div>
                                    <div className="aspect-[1.5/1] bg-[#F9F1E7] rounded-3xl overflow-hidden">
                                        <img src={product.image} className="w-full h-full object-cover" />
                                    </div>
                                </div>
                            </div>
                        )}
                        {activeTab === "additional" && (
                            <div className="bg-gray-50 p-10 rounded-[40px] text-left">
                                <table className="w-full">
                                    <tbody className="divide-y divide-gray-200">
                                        <tr className="py-4 flex justify-between"><td className="font-bold text-gray-900">Material</td><td className="text-right">Solid Oak & Premium Fabric</td></tr>
                                        <tr className="py-4 flex justify-between"><td className="font-bold text-gray-900">Finish</td><td className="text-right">Matte Charcoal</td></tr>
                                        <tr className="py-4 flex justify-between"><td className="font-bold text-gray-900">Assembly</td><td className="text-right">Expert Assembly Required</td></tr>
                                    </tbody>
                                </table>
                            </div>
                        )}
                        {activeTab === "reviews" && <p>Customer reviews section showing detailed feedback and ratings.</p>}
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
      </div>

      {/* Related Products */}
      <div className="border-t border-gray-100 py-20 px-4 md:px-16">
        <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-black text-gray-900 text-center mb-16">Related Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {relatedProducts.map(p => (
                    <ProductCard key={p.id} {...p} />
                ))}
            </div>
            <div className="flex justify-center mt-20">
                <Link href="/shop" className="border-2 border-[#B88E2F] text-[#B88E2F] px-16 py-4 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-[#B88E2F] hover:text-white transition-all shadow-lg hover:shadow-2xl">
                    Show More
                </Link>
            </div>
        </div>
      </div>
    </div>
  );
}
