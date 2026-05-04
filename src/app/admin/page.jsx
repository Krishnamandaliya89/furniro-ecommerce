"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  ShoppingBag, Package, Users, TrendingUp, LayoutDashboard, 
  ArrowUpRight, DollarSign, MessageSquare, AlertCircle, 
  ArrowDownRight, CheckCircle2, Clock, FileText, BarChart3
} from "lucide-react";
import Link from "next/link";

export default function SuperDashboard() {
  const [stats, setStats] = useState({
    orders: [],
    products: [],
    inquiries: [],
    revenue: 0,
    customers: 12
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAllData = async () => {
      try {
        const [ordersRes, productsRes, inquiriesRes] = await Promise.all([
          fetch("/api/orders"),
          fetch("/api/products"),
          fetch("/api/contact")
        ]);
        
        const orders = await ordersRes.json();
        const products = await productsRes.json();
        const inquiries = await inquiriesRes.json();
        
        setStats({
          orders,
          products,
          inquiries,
          revenue: orders.reduce((acc, curr) => acc + curr.total, 0),
          customers: 15 // Mocked for now
        });
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAllData();
  }, []);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="w-12 h-12 border-4 border-[#B88E2F] border-t-transparent rounded-full animate-spin" />
    </div>
  );

  const mainStats = [
    { title: "Gross Revenue", value: `Rs. ${stats.revenue.toLocaleString()}`, icon: DollarSign, color: "text-emerald-500", bg: "bg-emerald-50", trend: "+12.5%", isUp: true },
    { title: "Total Orders", value: stats.orders.length, icon: ShoppingBag, color: "text-[#B88E2F]", bg: "bg-[#F9F1E7]", trend: "+8.2%", isUp: true },
    { title: "Live Inventory", value: stats.products.length, icon: Package, color: "text-blue-500", bg: "bg-blue-50", trend: "Stable", isUp: true },
    { title: "Total Customers", value: stats.customers, icon: Users, color: "text-purple-500", bg: "bg-purple-50", trend: "+5.1%", isUp: true },
  ];

  return (
    <div className="min-h-screen bg-[#FDFBF9] py-12 px-4 md:px-16 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* Top Navigation / Breadcrumb */}
        <div className="flex justify-between items-center mb-12">
            <div>
                <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight flex items-center gap-4">
                    <div className="w-12 h-12 bg-black text-white rounded-2xl flex items-center justify-center">
                        <LayoutDashboard size={24} />
                    </div>
                    Owner Command Center
                </h1>
                <p className="text-gray-400 mt-2 font-medium">Monitoring Furniro's live ecosystem.</p>
            </div>
            <div className="flex items-center gap-4">
                <div className="bg-emerald-50 border border-emerald-100 px-4 py-2 rounded-xl flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-emerald-600 text-xs font-bold uppercase tracking-widest">Live Updates On</span>
                </div>
            </div>
        </div>

        {/* Major Analytics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {mainStats.map((stat, idx) => (
            <motion.div 
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100 relative overflow-hidden group hover:shadow-xl transition-all duration-300"
            >
              <div className={`${stat.bg} ${stat.color} w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <stat.icon size={28} />
              </div>
              <h3 className="text-gray-400 font-extrabold uppercase tracking-widest text-[10px] mb-2">{stat.title}</h3>
              <p className="text-3xl font-extrabold text-gray-900 mb-4">{stat.value}</p>
              <div className="flex items-center gap-2">
                <span className={`flex items-center gap-1 text-xs font-bold ${stat.isUp ? 'text-emerald-500' : 'text-red-500'}`}>
                    {stat.isUp ? <TrendingUp size={12} /> : <ArrowDownRight size={12} />} {stat.trend}
                </span>
                <span className="text-[10px] text-gray-300 font-bold uppercase">vs last month</span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Left Column: Management Shortcuts */}
            <div className="lg:col-span-2 flex flex-col gap-8">
                
                {/* Status Overview Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Link href="/admin/products" className="group h-full">
                        <div className="bg-white p-10 rounded-[40px] shadow-sm border border-gray-100 hover:shadow-2xl transition-all duration-500 relative overflow-hidden h-full flex flex-col justify-between">
                            <div>
                                <div className="w-12 h-12 bg-blue-50 text-blue-500 rounded-xl flex items-center justify-center mb-6">
                                    <Package size={24} />
                                </div>
                                <h2 className="text-2xl font-extrabold text-gray-900 mb-2">Inventory</h2>
                                <p className="text-gray-400 font-medium text-sm">Control products, prices, and stock levels.</p>
                            </div>
                            <div className="mt-8 flex items-center gap-2 text-blue-500 font-bold group-hover:gap-4 transition-all">
                                Open Catalog <ArrowUpRight size={20} />
                            </div>
                            <Package size={100} strokeWidth={0.5} className="text-gray-50 absolute -right-4 -bottom-4 group-hover:scale-110 transition-transform duration-700" />
                        </div>
                    </Link>

                    <Link href="/admin/orders" className="group h-full">
                        <div className="bg-white p-10 rounded-[40px] shadow-sm border border-gray-100 hover:shadow-2xl transition-all duration-500 relative overflow-hidden h-full flex flex-col justify-between">
                            <div>
                                <div className="w-12 h-12 bg-[#F9F1E7] text-[#B88E2F] rounded-xl flex items-center justify-center mb-6">
                                    <ShoppingBag size={24} />
                                </div>
                                <h2 className="text-2xl font-extrabold text-gray-900 mb-2">Orders</h2>
                                <p className="text-gray-400 font-medium text-sm">Track sales, shipments, and customer history.</p>
                            </div>
                            <div className="mt-8 flex items-center gap-2 text-[#B88E2F] font-bold group-hover:gap-4 transition-all">
                                Manage Sales <ArrowUpRight size={20} />
                            </div>
                            <ShoppingBag size={100} strokeWidth={0.5} className="text-gray-50 absolute -right-4 -bottom-4 group-hover:scale-110 transition-transform duration-700" />
                        </div>
                    </Link>

                    <Link href="/admin/users" className="group h-full">
                        <div className="bg-white p-10 rounded-[40px] shadow-sm border border-gray-100 hover:shadow-2xl transition-all duration-500 relative overflow-hidden h-full flex flex-col justify-between">
                            <div>
                                <div className="w-12 h-12 bg-purple-50 text-purple-500 rounded-xl flex items-center justify-center mb-6">
                                    <Users size={24} />
                                </div>
                                <h2 className="text-2xl font-extrabold text-gray-900 mb-2">Customers</h2>
                                <p className="text-gray-400 font-medium text-sm">View registered users and manage permissions.</p>
                            </div>
                            <div className="mt-8 flex items-center gap-2 text-purple-500 font-bold group-hover:gap-4 transition-all">
                                View Users <ArrowUpRight size={20} />
                            </div>
                            <Users size={100} strokeWidth={0.5} className="text-gray-50 absolute -right-4 -bottom-4 group-hover:scale-110 transition-transform duration-700" />
                        </div>
                    </Link>

                    <Link href="/admin/inquiries" className="group h-full">
                        <div className="bg-white p-10 rounded-[40px] shadow-sm border border-gray-100 hover:shadow-2xl transition-all duration-500 relative overflow-hidden h-full flex flex-col justify-between">
                            <div>
                                <div className="w-12 h-12 bg-emerald-50 text-emerald-500 rounded-xl flex items-center justify-center mb-6">
                                    <MessageSquare size={24} />
                                </div>
                                <h2 className="text-2xl font-extrabold text-gray-900 mb-2">Inquiries</h2>
                                <p className="text-gray-400 font-medium text-sm">Respond to feedback and help requests.</p>
                            </div>
                            <div className="mt-8 flex items-center gap-2 text-emerald-500 font-bold group-hover:gap-4 transition-all">
                                Help Desk <ArrowUpRight size={20} />
                            </div>
                            <MessageSquare size={100} strokeWidth={0.5} className="text-gray-50 absolute -right-4 -bottom-4 group-hover:scale-110 transition-transform duration-700" />
                        </div>
                    </Link>

                    <Link href="/admin/blog" className="group h-full">
                        <div className="bg-white p-10 rounded-[40px] shadow-sm border border-gray-100 hover:shadow-2xl transition-all duration-500 relative overflow-hidden h-full flex flex-col justify-between">
                            <div>
                                <div className="w-12 h-12 bg-orange-50 text-orange-500 rounded-xl flex items-center justify-center mb-6">
                                    <FileText size={24} />
                                </div>
                                <h2 className="text-2xl font-extrabold text-gray-900 mb-2">Articles</h2>
                                <p className="text-gray-400 font-medium text-sm">Write and publish stories to your blog.</p>
                            </div>
                            <div className="mt-8 flex items-center gap-2 text-orange-500 font-bold group-hover:gap-4 transition-all">
                                Open Editor <ArrowUpRight size={20} />
                            </div>
                            <FileText size={100} strokeWidth={0.5} className="text-gray-50 absolute -right-4 -bottom-4 group-hover:scale-110 transition-transform duration-700" />
                        </div>
                    </Link>

                    <Link href="/admin/analytics" className="group h-full">
                        <div className="bg-white p-10 rounded-[40px] shadow-sm border border-gray-100 hover:shadow-2xl transition-all duration-500 relative overflow-hidden h-full flex flex-col justify-between">
                            <div>
                                <div className="w-12 h-12 bg-rose-50 text-rose-500 rounded-xl flex items-center justify-center mb-6">
                                    <BarChart3 size={24} />
                                </div>
                                <h2 className="text-2xl font-extrabold text-gray-900 mb-2">Intelligence</h2>
                                <p className="text-gray-400 font-medium text-sm">Deep sales trends and business growth stats.</p>
                            </div>
                            <div className="mt-8 flex items-center gap-2 text-rose-500 font-bold group-hover:gap-4 transition-all">
                                View Trends <ArrowUpRight size={20} />
                            </div>
                            <BarChart3 size={100} strokeWidth={0.5} className="text-gray-50 absolute -right-4 -bottom-4 group-hover:scale-110 transition-transform duration-700" />
                        </div>
                    </Link>
                </div>

                {/* Recent Orders List */}
                <div className="bg-white p-10 rounded-[40px] shadow-sm border border-gray-100">
                    <div className="flex justify-between items-center mb-10">
                        <h3 className="text-2xl font-extrabold text-gray-900">Recent Sales</h3>
                        <Link href="/admin/orders" className="text-sm font-bold text-gray-400 hover:text-black transition-colors">View All Orders</Link>
                    </div>
                    <div className="flex flex-col gap-6">
                        {stats.orders.slice(0, 5).map((order) => (
                            <div key={order.id} className="flex items-center justify-between py-4 border-b border-gray-50 last:border-0 hover:bg-gray-50 px-4 -mx-4 rounded-2xl transition-colors">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-[#F9F1E7] rounded-xl flex items-center justify-center text-[#B88E2F] font-bold">
                                        {order.firstName[0]}
                                    </div>
                                    <div>
                                        <p className="font-extrabold text-gray-900">{order.firstName} {order.lastName}</p>
                                        <p className="text-xs text-gray-400 font-medium">{new Date(order.createdAt).toLocaleDateString()}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="font-extrabold text-gray-900">Rs. {order.total.toLocaleString()}</p>
                                    <span className="text-[10px] font-bold text-emerald-500 bg-emerald-50 px-2 py-0.5 rounded-full uppercase tracking-tighter">Success</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Right Column: Alerts & Feed */}
            <div className="lg:col-span-1 flex flex-col gap-8">
                
                {/* Inquiries / Messages Card */}
                <Link href="/admin/inquiries" className="group">
                    <div className="bg-black text-white p-10 rounded-[40px] shadow-2xl relative overflow-hidden">
                        <div className="relative z-10">
                            <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mb-6">
                                <MessageSquare size={24} className="text-white" />
                            </div>
                            <h2 className="text-2xl font-extrabold mb-2">Customer Inbox</h2>
                            <p className="text-white/60 font-medium text-sm">You have {stats.inquiries.filter(i => i.status === 'new').length} unread messages from customers.</p>
                            <div className="mt-8 flex items-center gap-2 text-white font-bold group-hover:gap-4 transition-all">
                                Open Messages <ArrowUpRight size={20} />
                            </div>
                        </div>
                        <MessageSquare size={160} strokeWidth={0.2} className="text-white opacity-5 absolute -right-12 -bottom-12 group-hover:scale-110 transition-transform duration-700" />
                    </div>
                </Link>

                {/* Notifications / Alerts Feed */}
                <div className="bg-white p-10 rounded-[40px] shadow-sm border border-gray-100 flex-grow">
                    <h3 className="text-xl font-extrabold text-gray-900 mb-8 flex items-center gap-3">
                        <AlertCircle className="text-[#B88E2F]" size={22} /> System Feed
                    </h3>
                    <div className="flex flex-col gap-8">
                        {stats.inquiries.slice(0, 3).map((inquiry) => (
                            <div key={inquiry.id} className="flex gap-4 group">
                                <div className="w-2 h-2 rounded-full bg-[#B88E2F] mt-2 shrink-0" />
                                <div>
                                    <p className="text-sm font-bold text-gray-900 group-hover:text-[#B88E2F] transition-colors">New message from {inquiry.name}</p>
                                    <p className="text-xs text-gray-400 font-medium mt-1 line-clamp-1">{inquiry.message}</p>
                                    <p className="text-[10px] text-gray-300 font-bold uppercase mt-2">Just Now</p>
                                </div>
                            </div>
                        ))}
                        <div className="flex gap-4 group">
                            <div className="w-2 h-2 rounded-full bg-emerald-500 mt-2 shrink-0" />
                            <div>
                                <p className="text-sm font-bold text-gray-900">Database Synchronized</p>
                                <p className="text-[10px] text-gray-300 font-bold uppercase mt-2">2 Hours Ago</p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>

        </div>

      </div>
    </div>
  );
}
