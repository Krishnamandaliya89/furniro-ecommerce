"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Trash2, Edit3, Search, Loader2, ArrowLeft, Image as ImageIcon, X, AlertCircle } from "lucide-react";
import Link from "next/link";

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [modalMode, setModalMode] = useState("add"); // 'add' or 'edit'
  const [showModal, setShowModal] = useState(false);
  const [currentProduct, setCurrentProduct] = useState({
    name: "",
    description: "",
    price: "",
    category: "Chairs",
    image: "/p1.png",
    stock: 10
  });

  const fetchProducts = async () => {
    try {
      const res = await fetch("/api/products");
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleOpenAdd = () => {
    setModalMode("add");
    setCurrentProduct({ name: "", description: "", price: "", category: "Chairs", image: "/p1.png", stock: 10 });
    setShowModal(true);
  };

  const handleOpenEdit = (product) => {
    setModalMode("edit");
    setCurrentProduct(product);
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const method = modalMode === "add" ? "POST" : "PUT";
    try {
      const res = await fetch("/api/products", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(currentProduct)
      });
      if (res.ok) {
        setShowModal(false);
        fetchProducts();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure? This cannot be undone.")) return;
    try {
      const res = await fetch(`/api/products?id=${id}`, { method: "DELETE" });
      if (res.ok) fetchProducts();
    } catch (err) {
      console.error(err);
    }
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#FDFBF9] py-12 px-4 md:px-16 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-16">
          <div>
            <Link href="/admin" className="flex items-center gap-2 text-[#B88E2F] font-bold mb-4 hover:underline">
              <ArrowLeft size={18} /> Back to Hub
            </Link>
            <h1 className="text-5xl font-extrabold text-gray-900 tracking-tighter">Inventory Console</h1>
            <p className="text-gray-400 mt-2 font-medium">Real-time control over your global product catalog.</p>
          </div>
          <button 
            onClick={handleOpenAdd}
            className="bg-black text-white px-10 py-5 rounded-[24px] shadow-2xl font-bold flex items-center gap-3 hover:bg-[#B88E2F] transition-all transform hover:scale-105 active:scale-95"
          >
            <Plus size={24} /> New Product
          </button>
        </div>

        {/* Search & Stats Bar */}
        <div className="flex flex-col lg:flex-row gap-6 mb-12">
            <div className="relative flex-grow">
                <input 
                    type="text" 
                    placeholder="Search by name or category..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full h-16 pl-14 pr-6 bg-white rounded-3xl border border-gray-100 shadow-sm focus:border-[#B88E2F] outline-none font-bold text-gray-900 transition-all"
                />
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-300" size={20} />
            </div>
            <div className="flex gap-4">
                <div className="bg-white px-8 h-16 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-4">
                    <span className="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest">Total SKU</span>
                    <span className="text-2xl font-black text-gray-900">{products.length}</span>
                </div>
                <div className="bg-white px-8 h-16 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-4">
                    <span className="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest">Low Stock</span>
                    <span className="text-2xl font-black text-red-500">{products.filter(p => (p.stock || 0) < 5).length}</span>
                </div>
            </div>
        </div>

        {/* Master Table */}
        <div className="bg-white rounded-[40px] shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50/50 text-gray-400 font-extrabold text-[10px] uppercase tracking-[0.3em]">
                  <th className="px-10 py-8">Product Details</th>
                  <th className="px-10 py-8">Classification</th>
                  <th className="px-10 py-8">Financials</th>
                  <th className="px-10 py-8">Stock Level</th>
                  <th className="px-10 py-8 text-right">Operations</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {loading ? (
                  [1,2,3,4].map(i => (
                    <tr key={i} className="animate-pulse"><td colSpan="5" className="h-24 bg-gray-50/20" /></tr>
                  ))
                ) : filteredProducts.length === 0 ? (
                  <tr><td colSpan="5" className="py-32 text-center font-bold text-gray-300">No matching products found.</td></tr>
                ) : (
                  filteredProducts.map((p, idx) => (
                    <motion.tr 
                      key={p.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="hover:bg-[#FDFBF9] transition-colors group"
                    >
                      <td className="px-10 py-8">
                        <div className="flex items-center gap-6">
                          <div className="w-16 h-16 bg-[#F9F1E7] rounded-2xl flex items-center justify-center shrink-0 border border-gray-100 overflow-hidden">
                            <img src={p.image} className="w-full h-full object-cover" />
                          </div>
                          <div>
                            <p className="font-black text-gray-900 text-lg">{p.name}</p>
                            <p className="text-xs text-gray-400 font-bold uppercase tracking-tighter mt-1">ID: {p.id.substring(0, 8)}...</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-10 py-8">
                        <span className="px-4 py-2 bg-gray-100 rounded-xl text-[10px] font-black text-gray-500 uppercase tracking-widest">
                          {p.category}
                        </span>
                      </td>
                      <td className="px-10 py-8">
                        <p className="font-black text-gray-900">Rp {p.price}</p>
                        {p.tag && <span className="text-[10px] font-bold text-emerald-500">{p.tag}</span>}
                      </td>
                      <td className="px-10 py-8">
                        <div className="flex flex-col gap-2">
                            <div className="flex justify-between items-center w-32">
                                <span className={`text-xs font-black ${(p.stock || 0) < 5 ? 'text-red-500' : 'text-gray-400'}`}>
                                    {(p.stock || 0)} Units
                                </span>
                                {(p.stock || 0) < 5 && <AlertCircle size={14} className="text-red-500" />}
                            </div>
                            <div className="w-32 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                <div 
                                    className={`h-full transition-all duration-1000 ${ (p.stock || 0) < 5 ? 'bg-red-500' : 'bg-emerald-500' }`} 
                                    style={{ width: `${Math.min(100, ((p.stock || 0) / 20) * 100)}%` }}
                                />
                            </div>
                        </div>
                      </td>
                      <td className="px-10 py-8 text-right">
                        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button 
                                onClick={() => handleOpenEdit(p)}
                                className="p-4 text-gray-400 hover:text-black hover:bg-gray-100 rounded-2xl transition-all"
                            >
                                <Edit3 size={20} />
                            </button>
                            <button 
                                onClick={() => handleDelete(p.id)}
                                className="p-4 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all"
                            >
                                <Trash2 size={20} />
                            </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Unified CRUD Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setShowModal(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-xl"
            />
            <motion.div 
              initial={{ scale: 0.9, y: 40 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 40 }}
              className="relative bg-white w-full max-w-2xl rounded-[48px] shadow-2xl overflow-hidden"
            >
              <div className="p-12">
                <div className="flex justify-between items-center mb-10">
                    <h2 className="text-3xl font-black text-gray-900">{modalMode === "add" ? "New Product" : "Edit Details"}</h2>
                    <button onClick={() => setShowModal(false)} className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-400 hover:text-black">
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="flex flex-col gap-3">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Product Title</label>
                    <input 
                      required value={currentProduct.name}
                      onChange={(e) => setCurrentProduct({...currentProduct, name: e.target.value})}
                      className="w-full h-14 px-6 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-[#B88E2F] outline-none font-bold" 
                    />
                  </div>
                  <div className="flex flex-col gap-3">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Category</label>
                    <select 
                      value={currentProduct.category}
                      onChange={(e) => setCurrentProduct({...currentProduct, category: e.target.value})}
                      className="w-full h-14 px-6 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-[#B88E2F] outline-none font-black"
                    >
                      <option>Chairs</option><option>Sofas</option><option>Tables</option><option>Lamps</option><option>Beds</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-3">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Pricing (Rp)</label>
                    <input 
                      required value={currentProduct.price}
                      onChange={(e) => setCurrentProduct({...currentProduct, price: e.target.value})}
                      className="w-full h-14 px-6 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-[#B88E2F] outline-none font-black" 
                    />
                  </div>
                  <div className="flex flex-col gap-3">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Stock Units</label>
                    <input 
                      type="number" required value={currentProduct.stock || 0}
                      onChange={(e) => setCurrentProduct({...currentProduct, stock: parseInt(e.target.value)})}
                      className="w-full h-14 px-6 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-[#B88E2F] outline-none font-black text-[#B88E2F]" 
                    />
                  </div>
                  <div className="flex flex-col gap-3 md:col-span-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Product Bio</label>
                    <textarea 
                      required value={currentProduct.description}
                      onChange={(e) => setCurrentProduct({...currentProduct, description: e.target.value})}
                      className="w-full h-32 p-6 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-[#B88E2F] outline-none font-medium resize-none" 
                    />
                  </div>
                  
                  <div className="md:col-span-2 mt-4">
                    <button 
                      type="submit"
                      className="w-full h-20 bg-black text-white rounded-3xl font-black text-lg shadow-2xl hover:bg-[#B88E2F] transition-all transform active:scale-95"
                    >
                      {modalMode === "add" ? "Create Listing" : "Update Records"}
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
