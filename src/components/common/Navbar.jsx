"use client";

import { User, Search, Heart, ShoppingCart, Menu, X } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

import { useCartStore } from "@/store/useCartStore";
import { useWishlistStore } from "@/store/useWishlistStore";

function Navbar() {
  const { user, logout, isAdmin } = useAuth();
  const { cart, toggleCart } = useCartStore();
  const wishlistCount = useWishlistStore((state) => state.wishlist.length);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 w-full flex justify-between items-center px-4 md:px-16 py-4 transition-all duration-500 z-[100] ${
        isScrolled 
          ? "glass shadow-md min-h-[80px] py-3" 
          : "bg-white min-h-[100px]"
      }`}
    >
      <Link href="/" className="gap-2 flex items-center group">
        <motion.div
          whileHover={{ rotate: 15 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <Image
            src="/icon.png"
            alt="Logo"
            width={41}
            height={41}
            className="w-auto h-[41px] object-contain"
          />
        </motion.div>
        <h1 className="text-black font-bold text-[28px] md:text-[34px] transition-all duration-300 group-hover:text-[#B88E2F]">
          Furniro
        </h1>
      </Link>

      {/* Desktop Links */}
      <div className="hidden md:flex items-center justify-between w-[430px]">
        {["Home", "Shop", "Blog", "Contact"].map((item) => (
          <Link 
            key={item}
            href={item === "Home" ? "/" : `/${item.toLowerCase()}`} 
            className="text-black font-semibold text-[16px] hover:text-[#B88E2F] transition-all duration-300 relative group"
          >
            {item}
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#B88E2F] transition-all duration-300 group-hover:w-full" />
          </Link>
        ))}
      </div>

      {/* Icons Section */}
      <div className="flex items-center gap-4 md:gap-[35px]">
        {/* User icon */}
        <div className="hidden sm:flex">
          {mounted && user ? (
            <div className="relative group">
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="w-10 h-10 rounded-full bg-[#B88E2F] flex items-center justify-center text-white font-bold text-[16px] cursor-pointer shadow-lg border-2 border-white group-hover:border-[#B88E2F] transition-all"
              >
                {user.name.charAt(0).toUpperCase()}
              </motion.div>
              
              {/* Invisible Bridge to prevent vanishing */}
              <div className="absolute h-4 w-full top-full left-0 hidden group-hover:block" />

              {/* Dropdown Menu */}
              <div className="absolute top-[calc(100%+10px)] right-0 bg-white shadow-2xl rounded-2xl p-5 hidden group-hover:flex flex-col gap-3 min-w-[240px] z-50 border border-gray-100 animate-in fade-in slide-in-from-top-2 duration-300">
                <div className="flex items-center gap-3 pb-3 border-b border-gray-50">
                   <div className="w-10 h-10 rounded-full bg-[#F9F1E7] flex items-center justify-center text-[#B88E2F] font-bold">
                      {user.name.charAt(0).toUpperCase()}
                   </div>
                   <div className="flex flex-col">
                      <span className="text-sm font-bold text-gray-900 leading-tight">{user.name}</span>
                      <span className="text-[10px] text-gray-400 truncate max-w-[140px]">{user.email}</span>
                   </div>
                </div>
                
                <Link href="/admin/orders" className="text-sm font-bold text-gray-600 hover:text-[#B88E2F] transition-colors py-1">
                  My Orders
                </Link>

                {isAdmin && (
                  <Link href="/admin" className="text-sm font-bold text-gray-600 hover:text-[#B88E2F] transition-colors py-1">
                    Store Management
                  </Link>
                )}
                
                <button
                  onClick={() => {
                    logout();
                    window.location.reload(); // Refresh to clear states
                  }}
                  className="w-full text-sm text-red-500 font-bold text-left py-2 px-4 rounded-xl hover:bg-red-50 transition-all duration-200 mt-2"
                >
                  Sign Out
                </button>
              </div>
            </div>
          ) : (
            <Link href="/auth" className="text-black hover:text-[#B88E2F] transition-all duration-300">
              <User size={24} className="hover:scale-110 transition-transform" />
            </Link>
          )}
        </div>

        <button className="hidden sm:block text-black hover:text-[#B88E2F] transition-all duration-300">
          <Search size={24} className="hover:scale-110 transition-transform" />
        </button>
        <Link href="/wishlist" className="hidden sm:block text-black hover:text-[#B88E2F] transition-all duration-300 relative">
          <Heart size={24} className="hover:scale-110 transition-transform" />
          {mounted && wishlistCount > 0 && (
            <motion.span 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-2 -right-2 bg-[#B88E2F] text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-lg"
            >
              {wishlistCount}
            </motion.span>
          )}
        </Link>
        <button 
          onClick={toggleCart}
          className="text-black hover:text-[#B88E2F] transition-all duration-300 relative"
        >
          <ShoppingCart size={24} className="hover:scale-110 transition-transform" />
          {mounted && cart.length > 0 && (
            <motion.span 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-2 -right-2 bg-[#B88E2F] text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-lg"
            >
              {cart.reduce((total, item) => total + item.quantity, 0)}
            </motion.span>
          )}
        </button>
        
        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-black hover:text-[#B88E2F] p-2 transition-transform active:scale-90"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-[80px] left-0 w-full bg-white shadow-2xl border-t border-gray-100 flex flex-col p-8 gap-8 md:hidden z-[90]"
          >
            {["Home", "Shop", "Blog", "Contact"].map((item) => (
              <Link 
                key={item}
                href={item === "Home" ? "/" : `/${item.toLowerCase()}`} 
                onClick={() => setMobileMenuOpen(false)}
                className="text-black font-bold text-xl hover:text-[#B88E2F] transition-colors"
              >
                {item}
              </Link>
            ))}
            <Link 
              href="/wishlist" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-black font-bold text-xl hover:text-[#B88E2F] transition-colors flex items-center justify-between"
            >
              Wishlist
              {wishlistCount > 0 && <span className="bg-[#B88E2F] text-white text-xs px-2 py-1 rounded-full">{wishlistCount}</span>}
            </Link>
            {isAdmin && (
              <Link 
                href="/admin" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-black font-bold text-xl hover:text-[#B88E2F] transition-colors"
              >
                Store Management
              </Link>
            )}
            <hr className="border-gray-100" />
            {mounted && user ? (
               <button 
                 onClick={() => { 
                   logout(); 
                   window.location.reload();
                 }} 
                 className="text-red-500 font-bold text-xl text-left"
               >
                 Sign Out ({user.name})
               </button>
            ) : (
              <Link 
                href="/auth" 
                onClick={() => setMobileMenuOpen(false)} 
                className="text-black font-bold text-xl flex items-center gap-3"
              >
                <User size={24}/> Sign In
              </Link>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export default Navbar;
