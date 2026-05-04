"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, MessageSquare, Trash2, CheckCircle, Clock, Search, ArrowLeft, Filter } from "lucide-react";
import Link from "next/link";

export default function AdminInquiries() {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  const fetchInquiries = async () => {
    try {
      const res = await fetch("/api/contact");
      const data = await res.json();
      setInquiries(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInquiries();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      const res = await fetch("/api/contact", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status })
      });
      if (res.ok) fetchInquiries();
    } catch (err) {
      console.error(err);
    }
  };

  const filteredInquiries = inquiries.filter(q => {
    if (filter === "all") return true;
    return q.status === filter;
  });

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 md:px-16 font-sans">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-12">
          <div>
            <Link href="/admin" className="flex items-center gap-2 text-[#B88E2F] font-bold mb-4 hover:underline">
              <ArrowLeft size={18} /> Back to Hub
            </Link>
            <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">Customer Inquiries</h1>
            <p className="text-gray-500 mt-2 font-medium">Manage and respond to messages from your customers.</p>
          </div>
          
          <div className="flex bg-white p-1.5 rounded-2xl shadow-sm border border-gray-100">
            {["all", "new", "replied"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-6 py-2.5 rounded-xl font-bold text-xs uppercase tracking-widest transition-all ${filter === f ? "bg-black text-white shadow-lg" : "text-gray-400 hover:text-black"}`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        {loading ? (
          <div className="flex flex-col gap-6">
            {[1, 2, 3].map(i => <div key={i} className="h-48 bg-white rounded-3xl animate-pulse" />)}
          </div>
        ) : filteredInquiries.length === 0 ? (
          <div className="bg-white p-20 rounded-[40px] text-center border border-gray-100">
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center text-gray-300 mx-auto mb-6">
              <Mail size={40} />
            </div>
            <h2 className="text-2xl font-extrabold text-gray-900">No messages found</h2>
            <p className="text-gray-400 mt-2 font-medium">When customers fill the contact form, they will appear here.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            <AnimatePresence>
              {filteredInquiries.map((q, idx) => (
                <motion.div
                  key={q.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: idx * 0.05 }}
                  className={`bg-white p-8 rounded-3xl shadow-sm border-l-8 transition-all hover:shadow-xl ${q.status === 'new' ? 'border-[#B88E2F]' : 'border-green-500'}`}
                >
                  <div className="flex flex-col md:flex-row justify-between gap-8">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-4">
                         <div className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-[#B88E2F]">
                            <MessageSquare size={20} />
                         </div>
                         <div>
                            <h3 className="font-extrabold text-gray-900 text-lg">{q.name}</h3>
                            <p className="text-gray-400 text-sm font-medium">{q.email}</p>
                         </div>
                         <span className={`ml-auto md:ml-0 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest ${q.status === 'new' ? 'bg-[#F9F1E7] text-[#B88E2F]' : 'bg-green-50 text-green-600'}`}>
                            {q.status}
                         </span>
                      </div>
                      <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Subject: {q.subject || 'No Subject'}</p>
                        <p className="text-gray-700 font-medium leading-relaxed">{q.message}</p>
                      </div>
                      <p className="mt-4 text-[10px] text-gray-300 font-bold uppercase flex items-center gap-2">
                        <Clock size={12} /> Received on {new Date(q.createdAt).toLocaleString()}
                      </p>
                    </div>

                    <div className="flex flex-row md:flex-col gap-3 shrink-0">
                      {q.status === 'new' ? (
                        <button 
                          onClick={() => updateStatus(q.id, 'replied')}
                          className="flex-1 md:w-40 h-12 bg-black text-white rounded-xl font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-[#B88E2F] transition-all shadow-lg"
                        >
                          <CheckCircle size={16} /> Mark Replied
                        </button>
                      ) : (
                        <button 
                          onClick={() => updateStatus(q.id, 'new')}
                          className="flex-1 md:w-40 h-12 border-2 border-gray-100 text-gray-400 rounded-xl font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-gray-50 transition-all"
                        >
                          <Clock size={16} /> Mark New
                        </button>
                      )}
                      <a 
                        href={`mailto:${q.email}?subject=Re: ${q.subject || 'Inquiry'}`}
                        className="flex-1 md:w-40 h-12 bg-[#F9F1E7] text-[#B88E2F] rounded-xl font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-[#B88E2F] hover:text-white transition-all shadow-sm"
                      >
                        <Mail size={16} /> Reply Email
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
