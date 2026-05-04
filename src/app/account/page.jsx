"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { User, Package, Settings, LogOut, ChevronRight, Clock, MapPin, Mail } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function AccountPage() {
  const { user, logout, loading: authLoading } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/auth");
      return;
    }

    const fetchMyOrders = async () => {
      if (!user) return;
      try {
        const res = await fetch(`/api/orders?email=${user.email}`);
        const data = await res.json();
        setOrders(data);
      } catch (err) {
        console.error("Failed to fetch orders:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchMyOrders();
  }, [user, authLoading, router]);

  if (authLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="w-12 h-12 border-4 border-[#B88E2F] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 md:px-16 font-sans">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
              <div className="bg-[#B88E2F] p-8 text-white">
                <div className="w-20 h-20 bg-white/20 rounded-2xl backdrop-blur-md flex items-center justify-center text-3xl font-extrabold mb-4 border border-white/30">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <h2 className="text-xl font-extrabold truncate">{user.name}</h2>
                <p className="text-white/70 text-xs font-medium truncate">{user.email}</p>
              </div>
              <div className="p-4 flex flex-col gap-2">
                <button className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl text-[#B88E2F] font-bold transition-all">
                  <div className="flex items-center gap-3">
                    <Package size={20} /> My Orders
                  </div>
                  <ChevronRight size={18} />
                </button>
                <button className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-2xl text-gray-400 hover:text-black font-bold transition-all group">
                  <div className="flex items-center gap-3">
                    <User size={20} /> Profile Details
                  </div>
                  <ChevronRight size={18} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
                <button className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-2xl text-gray-400 hover:text-black font-bold transition-all group">
                  <div className="flex items-center gap-3">
                    <Settings size={20} /> Settings
                  </div>
                  <ChevronRight size={18} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
                <hr className="my-2 border-gray-100" />
                <button 
                  onClick={() => { logout(); router.push("/"); }}
                  className="flex items-center gap-3 p-4 text-red-500 font-bold hover:bg-red-50 rounded-2xl transition-all"
                >
                  <LogOut size={20} /> Sign Out
                </button>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="flex flex-col gap-10">
              {/* Profile Card */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white p-10 rounded-[40px] shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-center gap-8"
              >
                <div className="flex flex-col gap-2 text-center md:text-left">
                  <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">Welcome, {user.name.split(' ')[0]}!</h1>
                  <p className="text-gray-400 font-medium">Check your recent orders and manage your account settings.</p>
                </div>
                <div className="flex gap-4">
                   <div className="px-6 py-3 bg-[#F9F1E7] rounded-2xl text-[#B88E2F] font-bold text-center">
                      <p className="text-xs uppercase opacity-60">Total Spent</p>
                      <p className="text-xl">Rs. {orders.reduce((sum, o) => sum + o.total, 0).toLocaleString()}</p>
                   </div>
                </div>
              </motion.div>

              {/* Recent Orders */}
              <div className="flex flex-col gap-8">
                <h3 className="text-2xl font-extrabold text-gray-900">Recent Orders</h3>
                
                {loading ? (
                  <div className="flex flex-col gap-4">
                    {[1, 2].map(i => <div key={i} className="h-32 bg-white rounded-3xl animate-pulse" />)}
                  </div>
                ) : orders.length === 0 ? (
                  <div className="bg-white p-20 rounded-[40px] border-2 border-dashed border-gray-100 flex flex-col items-center justify-center gap-6 text-center">
                    <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center text-gray-300">
                      <Package size={40} />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-gray-900">You haven't placed any orders yet</h4>
                      <p className="text-gray-400 mt-1 font-medium">Start shopping to see your orders here!</p>
                    </div>
                    <Link href="/shop" className="bg-black text-white px-10 py-4 rounded-2xl font-bold shadow-xl hover:bg-[#B88E2F] transition-all">
                      Browse Shop
                    </Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-6">
                    {orders.map((order, idx) => (
                      <Link href={`/account/orders/${order.id}`} key={order.id}>
                        <motion.div 
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all group mb-4 cursor-pointer"
                        >
                          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                            <div className="flex items-center gap-6">
                              <div className="w-16 h-16 bg-[#F9F1E7] rounded-2xl flex items-center justify-center text-[#B88E2F]">
                                <Clock size={24} />
                              </div>
                              <div>
                                <div className="flex items-center gap-3 mb-1">
                                  <span className="font-extrabold text-gray-900">{order.id}</span>
                                  <span className="px-3 py-1 bg-green-50 text-green-600 rounded-full text-[10px] font-extrabold uppercase tracking-widest">Confirmed</span>
                                </div>
                                <p className="text-sm text-gray-400 font-medium">Placed on {new Date(order.createdAt).toLocaleDateString()}</p>
                              </div>
                            </div>
                            
                            <div className="flex flex-col items-end gap-2 w-full md:w-auto">
                              <span className="text-2xl font-extrabold text-[#B88E2F]">Rs. {order.total.toLocaleString()}</span>
                              <div className="flex gap-2">
                                 {order.items.slice(0, 3).map((item, i) => (
                                   <span key={i} className="text-[10px] font-bold bg-gray-50 px-2 py-1 rounded-lg">
                                     {item.name} x{item.quantity}
                                   </span>
                                 ))}
                                 {order.items.length > 3 && <span className="text-[10px] font-bold text-gray-400">+{order.items.length - 3} more</span>}
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
