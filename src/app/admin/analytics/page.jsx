"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  TrendingUp, TrendingDown, DollarSign, ShoppingBag, 
  Users, BarChart3, ArrowLeft, Calendar, Filter, 
  Download, ArrowUpRight, Award, MapPin
} from "lucide-react";
import Link from "next/link";

export default function AnalyticsPage() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState({
    totalRevenue: 0,
    totalOrders: 0,
    totalCustomers: 15,
    recentSales: [],
    categoryStats: [
      { name: "Sofas", value: 45, color: "#B88E2F" },
      { name: "Chairs", value: 30, color: "#000000" },
      { name: "Tables", value: 15, color: "#666666" },
      { name: "Others", value: 10, color: "#E0E0E0" }
    ],
    revenueData: [45, 52, 38, 65, 48, 72, 58] // Mocked trend
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [ordersRes, usersRes] = await Promise.all([
          fetch("/api/orders"),
          fetch("/api/auth/users")
        ]);
        const orders = await ordersRes.json();
        const users = await usersRes.json();
        
        setData(prev => ({
          ...prev,
          totalRevenue: orders.reduce((acc, curr) => acc + curr.total, 0),
          totalOrders: orders.length,
          totalCustomers: users.length,
          recentSales: orders.slice(0, 8)
        }));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-[#FDFBF9]">
        <div className="w-12 h-12 border-4 border-[#B88E2F] border-t-transparent rounded-full animate-spin" />
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FDFBF9] py-12 px-4 md:px-16 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-16">
          <div>
            <Link href="/admin" className="flex items-center gap-2 text-[#B88E2F] font-bold mb-4 hover:underline">
              <ArrowLeft size={18} /> Back to Hub
            </Link>
            <h1 className="text-5xl font-black text-gray-900 tracking-tighter">Business Intelligence</h1>
            <p className="text-gray-400 mt-2 font-medium">Deep insights into your furniture empire's growth.</p>
          </div>
          <div className="flex gap-4">
              <button className="bg-white border border-gray-100 p-4 rounded-2xl shadow-sm hover:shadow-md transition-all">
                <Calendar size={20} className="text-gray-400" />
              </button>
              <button className="bg-black text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-3 shadow-xl hover:bg-[#B88E2F] transition-all">
                <Download size={20} /> Export Report
              </button>
          </div>
        </div>

        {/* Primary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {[
                { label: "Gross Revenue", value: `Rs. ${data.totalRevenue.toLocaleString()}`, icon: DollarSign, trend: "+14.2%", up: true, color: "text-emerald-500", bg: "bg-emerald-50" },
                { label: "Active Orders", value: data.totalOrders, icon: ShoppingBag, trend: "+8.4%", up: true, color: "text-[#B88E2F]", bg: "bg-[#F9F1E7]" },
                { label: "Total Users", value: data.totalCustomers, icon: Users, trend: "+2.1%", up: true, color: "text-blue-500", bg: "bg-blue-50" },
                { label: "Conversion", value: "3.4%", icon: TrendingUp, trend: "-0.5%", up: false, color: "text-purple-500", bg: "bg-purple-50" },
            ].map((stat, i) => (
                <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100 group hover:shadow-xl transition-all"
                >
                    <div className={`${stat.bg} ${stat.color} w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                        <stat.icon size={24} />
                    </div>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">{stat.label}</p>
                    <p className="text-3xl font-black text-gray-900 mb-4">{stat.value}</p>
                    <div className="flex items-center gap-2">
                        <span className={`text-xs font-bold flex items-center gap-1 ${stat.up ? 'text-emerald-500' : 'text-red-500'}`}>
                            {stat.up ? <TrendingUp size={12} /> : <TrendingDown size={12} />} {stat.trend}
                        </span>
                        <span className="text-[10px] text-gray-300 font-bold uppercase">vs last month</span>
                    </div>
                </motion.div>
            ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Main Chart Section */}
            <div className="lg:col-span-2 bg-white p-10 rounded-[48px] shadow-sm border border-gray-100 relative overflow-hidden">
                <div className="flex justify-between items-center mb-12 relative z-10">
                    <div>
                        <h3 className="text-2xl font-black text-gray-900">Revenue Trends</h3>
                        <p className="text-gray-400 text-sm font-medium">Monthly performance visualizer</p>
                    </div>
                    <div className="flex gap-2 bg-gray-50 p-1.5 rounded-xl font-bold text-[10px]">
                        <button className="px-4 py-2 bg-white shadow-sm rounded-lg">WEEKLY</button>
                        <button className="px-4 py-2 text-gray-400">MONTHLY</button>
                    </div>
                </div>

                {/* Custom SVG Line Chart */}
                <div className="h-64 w-full relative group">
                    <svg className="w-full h-full overflow-visible">
                        <defs>
                            <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#B88E2F" stopOpacity="0.2" />
                                <stop offset="100%" stopColor="#B88E2F" stopOpacity="0" />
                            </linearGradient>
                        </defs>
                        {/* Grid Lines */}
                        {[0, 1, 2, 3].map(i => (
                            <line key={i} x1="0" y1={i * 85.3} x2="100%" y2={i * 85.3} stroke="#F3F4F6" strokeWidth="1" />
                        ))}
                        {/* Area Fill */}
                        <path 
                            d={`M 0 256 ${data.revenueData.map((v, i) => `L ${(i / (data.revenueData.length - 1)) * 100}% ${256 - (v * 2.5)}`).join(" ")} L 100% 256 Z`}
                            fill="url(#chartGradient)"
                        />
                        {/* Main Line */}
                        <motion.path 
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 2, ease: "easeInOut" }}
                            d={`M 0 ${256 - (data.revenueData[0] * 2.5)} ${data.revenueData.map((v, i) => `L ${(i / (data.revenueData.length - 1)) * 100}% ${256 - (v * 2.5)}`).join(" ")}`}
                            fill="none"
                            stroke="#B88E2F"
                            strokeWidth="4"
                            strokeLinecap="round"
                        />
                        {/* Data Points */}
                        {data.revenueData.map((v, i) => (
                            <motion.circle 
                                key={i}
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: 1 + (i * 0.1) }}
                                cx={`${(i / (data.revenueData.length - 1)) * 100}%`}
                                cy={256 - (v * 2.5)}
                                r="6"
                                fill="#B88E2F"
                                stroke="white"
                                strokeWidth="3"
                                className="cursor-pointer hover:r-8 transition-all"
                            />
                        ))}
                    </svg>
                    <div className="absolute inset-0 flex justify-between items-end pt-4 -mx-2">
                        {["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"].map(day => (
                            <span key={day} className="text-[10px] font-black text-gray-300 tracking-widest">{day}</span>
                        ))}
                    </div>
                </div>

                <div className="mt-16 flex items-center gap-12 border-t border-gray-50 pt-10">
                    <div className="flex flex-col">
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Avg daily</span>
                        <span className="text-xl font-black text-gray-900">Rs. 42,500</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Peak Time</span>
                        <span className="text-xl font-black text-gray-900">18:00 - 21:00</span>
                    </div>
                </div>
            </div>

            {/* Right Column: Category Distribution */}
            <div className="bg-white p-10 rounded-[48px] shadow-sm border border-gray-100 flex flex-col justify-between">
                <div>
                    <h3 className="text-2xl font-black text-gray-900 mb-2">Category Split</h3>
                    <p className="text-gray-400 text-sm font-medium mb-12">Sales distribution by department</p>
                    
                    {/* Custom SVG Donut Chart */}
                    <div className="relative w-48 h-48 mx-auto mb-12">
                        <svg className="w-full h-full -rotate-90">
                            <circle cx="96" cy="96" r="80" fill="none" stroke="#F3F4F6" strokeWidth="20" />
                            <circle 
                                cx="96" cy="96" r="80" fill="none" stroke="#B88E2F" 
                                strokeWidth="20" strokeDasharray="502" strokeDashoffset="125"
                                strokeLinecap="round"
                            />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-3xl font-black text-gray-900">45%</span>
                            <span className="text-[8px] font-black text-gray-400 uppercase tracking-widest">Sofas</span>
                        </div>
                    </div>

                    <div className="flex flex-col gap-6">
                        {data.categoryStats.map(cat => (
                            <div key={cat.name} className="flex justify-between items-center">
                                <div className="flex items-center gap-3">
                                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: cat.color }} />
                                    <span className="text-xs font-bold text-gray-600">{cat.name}</span>
                                </div>
                                <span className="text-xs font-black text-gray-900">{cat.value}%</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-[#F9F1E7] p-6 rounded-3xl mt-8 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Award className="text-[#B88E2F]" size={24} />
                        <div>
                            <p className="text-xs font-black text-[#B88E2F]">TOP PERFORMER</p>
                            <p className="text-sm font-bold text-gray-900">Living Room</p>
                        </div>
                    </div>
                    <ArrowUpRight className="text-[#B88E2F]" size={20} />
                </div>
            </div>

            {/* Bottom Row: Geographic / Recent Sales */}
            <div className="lg:col-span-3 bg-white p-10 rounded-[48px] shadow-sm border border-gray-100">
                <div className="flex justify-between items-center mb-10">
                    <h3 className="text-2xl font-black text-gray-900">Live Sales Feed</h3>
                    <button className="text-xs font-black text-[#B88E2F] uppercase tracking-widest hover:underline">Download CSV</button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {data.recentSales.map((sale) => (
                        <div key={sale.id} className="p-6 bg-[#FDFBF9] rounded-[32px] border border-gray-50 group hover:shadow-lg transition-all">
                            <div className="flex justify-between items-start mb-4">
                                <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center font-black text-[#B88E2F]">
                                    {sale.firstName[0]}
                                </div>
                                <span className="text-[10px] font-black text-emerald-500 bg-emerald-50 px-2 py-1 rounded-lg">PAID</span>
                            </div>
                            <p className="font-black text-gray-900 line-clamp-1">{sale.firstName} {sale.lastName}</p>
                            <p className="text-xs font-bold text-gray-400 mt-1">Rs. {sale.total.toLocaleString()}</p>
                            <div className="flex items-center gap-2 mt-4 text-[10px] text-gray-300 font-bold uppercase tracking-tighter">
                                <MapPin size={10} /> {sale.city || "Mumbai"}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

        </div>

      </div>
    </div>
  );
}
