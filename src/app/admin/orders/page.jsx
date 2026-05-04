"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Package, Calendar, User, CreditCard, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await fetch("/api/orders");
        const data = await res.json();
        setOrders(data);
      } catch (err) {
        console.error("Failed to fetch orders:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-12">
          <div>
            <Link href="/" className="flex items-center gap-2 text-[#B88E2F] font-bold mb-4 hover:underline">
              <ArrowLeft size={18} /> Back to Store
            </Link>
            <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">Admin Dashboard: Orders</h1>
            <p className="text-gray-500 mt-2 font-medium">Manage and track your latest customer orders.</p>
          </div>
          <div className="bg-[#B88E2F] text-white px-6 py-3 rounded-2xl shadow-xl font-bold">
            Total Orders: {orders.length}
          </div>
        </div>

        {/* Orders Table */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-100/50 text-gray-400 font-extrabold text-xs uppercase tracking-[0.2em]">
                  <th className="px-8 py-6">Order ID</th>
                  <th className="px-8 py-6">Customer</th>
                  <th className="px-8 py-6">Date</th>
                  <th className="px-8 py-6">Items</th>
                  <th className="px-8 py-6">Total</th>
                  <th className="px-8 py-6">Payment</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {loading ? (
                  Array.from({ length: 3 }).map((_, i) => (
                    <tr key={i} className="animate-pulse">
                      <td colSpan="6" className="px-8 py-8 bg-gray-50/20" />
                    </tr>
                  ))
                ) : orders.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="px-8 py-20 text-center text-gray-400 font-bold">
                      No orders found in the database.
                    </td>
                  </tr>
                ) : (
                  orders.map((order, idx) => (
                    <motion.tr 
                      key={order.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-8 py-6 font-extrabold text-gray-900">{order.id}</td>
                      <td className="px-8 py-6">
                        <div className="flex flex-col">
                          <span className="font-bold text-gray-900">{order.firstName} {order.lastName}</span>
                          <span className="text-xs text-gray-400">{order.email}</span>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-2 text-gray-500 font-medium">
                          <Calendar size={14} />
                          {new Date(order.createdAt).toLocaleDateString()}
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex flex-col gap-1">
                          {order.items.map((item, i) => (
                            <span key={i} className="text-xs font-bold bg-[#F9F1E7] text-[#B88E2F] px-2 py-1 rounded-lg w-fit">
                              {item.name} x{item.quantity}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="px-8 py-6 font-extrabold text-gray-900">Rs. {order.total.toLocaleString()}</td>
                      <td className="px-8 py-6">
                        <span className={`px-4 py-2 rounded-full text-xs font-extrabold uppercase tracking-wider ${
                          order.paymentMethod === 'bank' ? 'bg-blue-50 text-blue-600' : 'bg-green-50 text-green-600'
                        }`}>
                          {order.paymentMethod === 'bank' ? 'Bank' : 'COD'}
                        </span>
                      </td>
                    </motion.tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
