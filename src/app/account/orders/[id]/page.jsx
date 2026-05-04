"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, Package, Clock, MapPin, CreditCard, ChevronRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function OrderDetailsPage() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const res = await fetch("/api/orders");
        const orders = await res.json();
        const found = orders.find(o => o.id === id);
        if (found) {
          setOrder(found);
        } else {
          router.push("/account");
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [id, router]);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-[#B88E2F] border-t-transparent rounded-full animate-spin" />
    </div>
  );

  if (!order) return null;

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 md:px-16 font-sans">
      <div className="max-w-4xl mx-auto">
        <Link href="/account" className="flex items-center gap-2 text-[#B88E2F] font-bold mb-8 hover:underline">
          <ArrowLeft size={18} /> Back to My Orders
        </Link>

        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-[40px] shadow-2xl overflow-hidden border border-gray-100"
        >
            {/* Order Header */}
            <div className="bg-[#F9F1E7] p-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div>
                    <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-2">Order {order.id}</h1>
                    <div className="flex items-center gap-3">
                        <span className="px-4 py-1.5 bg-green-100 text-green-700 rounded-full text-xs font-extrabold uppercase tracking-widest">Payment Confirmed</span>
                        <span className="text-gray-400 font-medium text-sm">Placed on {new Date(order.createdAt).toLocaleDateString()}</span>
                    </div>
                </div>
                <div className="text-right">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Total Amount</p>
                    <p className="text-3xl font-extrabold text-[#B88E2F]">Rs. {order.total.toLocaleString()}</p>
                </div>
            </div>

            {/* Order Items */}
            <div className="p-10 border-b border-gray-100">
                <h3 className="text-xl font-extrabold text-gray-900 mb-8 flex items-center gap-3">
                    <Package className="text-[#B88E2F]" /> Order Items
                </h3>
                <div className="flex flex-col gap-8">
                    {order.items.map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between group">
                            <div className="flex items-center gap-6">
                                <div className="w-20 h-20 bg-gray-50 rounded-2xl overflow-hidden relative border border-gray-100 shrink-0">
                                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                                </div>
                                <div>
                                    <h4 className="font-extrabold text-gray-900 text-lg group-hover:text-[#B88E2F] transition-colors">{item.name}</h4>
                                    <p className="text-gray-400 font-medium text-sm">Quantity: <span className="text-gray-900 font-bold">{item.quantity}</span></p>
                                </div>
                            </div>
                            <span className="font-extrabold text-gray-900 text-lg">{item.price}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Shipping & Payment Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="p-10 border-r border-gray-100">
                    <h3 className="text-xl font-extrabold text-gray-900 mb-8 flex items-center gap-3">
                        <MapPin className="text-[#B88E2F]" /> Shipping Address
                    </h3>
                    <div className="text-gray-600 font-medium leading-relaxed">
                        <p className="font-bold text-gray-900 text-lg mb-1">{order.firstName} {order.lastName}</p>
                        <p>{order.streetAddress}</p>
                        <p>{order.city}, {order.province}</p>
                        <p>{order.zipCode}</p>
                        <p className="mt-4 flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#B88E2F]" />
                            {order.phone}
                        </p>
                    </div>
                </div>
                <div className="p-10">
                    <h3 className="text-xl font-extrabold text-gray-900 mb-8 flex items-center gap-3">
                        <CreditCard className="text-[#B88E2F]" /> Payment Method
                    </h3>
                    <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                        <p className="font-bold text-gray-900 uppercase tracking-widest text-xs mb-2">Method</p>
                        <p className="text-lg font-extrabold text-gray-700">
                            {order.paymentMethod === 'bank' ? 'Direct Bank Transfer' : 'Cash On Delivery'}
                        </p>
                        <p className="text-sm text-gray-400 mt-2 font-medium">Transaction ID: TXN-{Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
                    </div>
                </div>
            </div>

            {/* Footer Summary */}
            <div className="p-10 bg-gray-50/50 flex flex-col gap-4">
                <div className="flex justify-between items-center text-gray-500 font-bold">
                    <span>Subtotal</span>
                    <span>Rs. {order.total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center text-gray-500 font-bold">
                    <span>Shipping Fee</span>
                    <span className="text-emerald-500">FREE</span>
                </div>
                <hr className="my-2 border-gray-100" />
                <div className="flex justify-between items-center">
                    <span className="text-xl font-extrabold text-gray-900">Total Charged</span>
                    <span className="text-3xl font-extrabold text-[#B88E2F]">Rs. {order.total.toLocaleString()}</span>
                </div>
            </div>
        </motion.div>
      </div>
    </div>
  );
}
