"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Users, Mail, Trash2, Shield, User, ArrowLeft, Search, UserCheck } from "lucide-react";
import Link from "next/link";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchUsers = async () => {
    try {
      const res = await fetch("/api/auth/users");
      const data = await res.json();
      setUsers(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const deleteUser = async (id) => {
    if (!confirm("Are you sure you want to remove this user?")) return;
    try {
      const res = await fetch(`/api/auth/users?id=${id}`, { method: "DELETE" });
      if (res.ok) fetchUsers();
    } catch (err) {
      console.error(err);
    }
  };

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 md:px-16 font-sans">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-12">
          <div>
            <Link href="/admin" className="flex items-center gap-2 text-[#B88E2F] font-bold mb-4 hover:underline">
              <ArrowLeft size={18} /> Back to Hub
            </Link>
            <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">User Management</h1>
            <p className="text-gray-500 mt-2 font-medium">Manage your registered customers and administrators.</p>
          </div>
          
          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
                type="text" 
                placeholder="Search by name or email..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full h-14 pl-12 pr-6 bg-white border border-gray-100 rounded-2xl shadow-sm outline-none focus:border-[#B88E2F] transition-all font-medium text-gray-900"
            />
          </div>
        </div>

        {/* Content */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => <div key={i} className="h-48 bg-white rounded-3xl animate-pulse" />)}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {filteredUsers.map((user, idx) => {
                const isAdmin = user.email.toLowerCase().includes("admin");
                return (
                  <motion.div
                    key={user.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ delay: idx * 0.05 }}
                    className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100 relative group overflow-hidden"
                  >
                    <div className={`absolute top-0 right-0 w-24 h-24 ${isAdmin ? 'bg-black' : 'bg-[#B88E2F]'} opacity-5 rounded-bl-[80px]`} />
                    
                    <div className="flex items-center gap-5 mb-8">
                        <div className={`w-16 h-16 ${isAdmin ? 'bg-black text-white' : 'bg-[#F9F1E7] text-[#B88E2F]'} rounded-2xl flex items-center justify-center text-2xl font-extrabold shadow-lg`}>
                            {user.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <h3 className="font-extrabold text-gray-900 text-lg flex items-center gap-2">
                                {user.name}
                                {isAdmin && <Shield size={16} className="text-black" />}
                            </h3>
                            <div className="flex items-center gap-2 text-gray-400 text-xs font-bold uppercase tracking-widest mt-1">
                                {isAdmin ? "Administrator" : "Customer"}
                            </div>
                        </div>
                    </div>

                    <div className="space-y-4 mb-8">
                        <div className="flex items-center gap-3 text-gray-500 font-medium text-sm">
                            <Mail size={16} className="text-gray-300" />
                            {user.email}
                        </div>
                        <div className="flex items-center gap-3 text-gray-500 font-medium text-sm">
                            <UserCheck size={16} className="text-gray-300" />
                            Joined {new Date(parseInt(user.id) || Date.now()).toLocaleDateString()}
                        </div>
                    </div>

                    <div className="flex gap-3">
                        {!isAdmin ? (
                            <button 
                                onClick={() => deleteUser(user.id)}
                                className="flex-1 h-12 bg-red-50 text-red-500 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-red-500 hover:text-white transition-all flex items-center justify-center gap-2"
                            >
                                <Trash2 size={16} /> Delete User
                            </button>
                        ) : (
                            <div className="flex-1 h-12 bg-gray-50 text-gray-400 rounded-xl font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2">
                                <Shield size={16} /> System Admin
                            </div>
                        )}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
