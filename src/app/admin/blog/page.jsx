"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Trash2, FileText, Image as ImageIcon, Layout, ArrowLeft, Loader2, Calendar, User } from "lucide-react";
import Link from "next/link";

export default function AdminBlog() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [newPost, setNewPost] = useState({
    title: "",
    excerpt: "",
    content: "",
    image: "/b1.png",
    author: "Admin",
    category: "Design"
  });

  const fetchPosts = async () => {
    try {
      const res = await fetch("/api/blog");
      const data = await res.json();
      setPosts(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleAddPost = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/blog", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newPost)
      });
      if (res.ok) {
        setShowAddForm(false);
        setNewPost({ title: "", excerpt: "", content: "", image: "/b1.png", author: "Admin", category: "Design" });
        fetchPosts();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const deletePost = async (id) => {
    if (!confirm("Are you sure?")) return;
    try {
      await fetch(`/api/blog?id=${id}`, { method: "DELETE" });
      fetchPosts();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 md:px-16 font-sans">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-12">
          <div>
            <Link href="/admin" className="flex items-center gap-2 text-[#B88E2F] font-bold mb-4 hover:underline">
              <ArrowLeft size={18} /> Back to Hub
            </Link>
            <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">Blog Management</h1>
            <p className="text-gray-500 mt-2 font-medium">Create and manage your website articles.</p>
          </div>
          
          <button 
            onClick={() => setShowAddForm(!showAddForm)}
            className="bg-black text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-3 shadow-xl hover:bg-[#B88E2F] transition-all transform hover:scale-105 active:scale-95"
          >
            {showAddForm ? "Cancel" : <><Plus size={20} /> Create New Post</>}
          </button>
        </div>

        {/* Add Form */}
        <AnimatePresence>
          {showAddForm && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden mb-12"
            >
              <form onSubmit={handleAddPost} className="bg-white p-10 rounded-[40px] shadow-2xl border border-gray-100 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex flex-col gap-2">
                  <label className="font-bold text-gray-700">Post Title</label>
                  <input 
                    required
                    value={newPost.title}
                    onChange={e => setNewPost({...newPost, title: e.target.value})}
                    placeholder="e.g. Modern Minimalist Living"
                    className="h-14 px-6 rounded-xl border-2 border-gray-100 focus:border-[#B88E2F] outline-none font-medium"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-bold text-gray-700">Category</label>
                  <select 
                    value={newPost.category}
                    onChange={e => setNewPost({...newPost, category: e.target.value})}
                    className="h-14 px-6 rounded-xl border-2 border-gray-100 focus:border-[#B88E2F] outline-none font-bold"
                  >
                    <option>Design</option>
                    <option>Handmade</option>
                    <option>Wood</option>
                    <option>Crafts</option>
                  </select>
                </div>
                <div className="flex flex-col gap-2 md:col-span-2">
                  <label className="font-bold text-gray-700">Excerpt (Short Summary)</label>
                  <input 
                    required
                    value={newPost.excerpt}
                    onChange={e => setNewPost({...newPost, excerpt: e.target.value})}
                    placeholder="A brief introduction to the post..."
                    className="h-14 px-6 rounded-xl border-2 border-gray-100 focus:border-[#B88E2F] outline-none font-medium"
                  />
                </div>
                <div className="flex flex-col gap-2 md:col-span-2">
                  <label className="font-bold text-gray-700">Full Content</label>
                  <textarea 
                    required
                    value={newPost.content}
                    onChange={e => setNewPost({...newPost, content: e.target.value})}
                    placeholder="Write your article here..."
                    className="h-48 p-6 rounded-xl border-2 border-gray-100 focus:border-[#B88E2F] outline-none font-medium resize-none"
                  />
                </div>
                <div className="md:col-span-2 flex justify-end">
                   <button 
                     disabled={isSubmitting}
                     type="submit" 
                     className="bg-[#B88E2F] text-white px-12 py-4 rounded-xl font-bold shadow-lg hover:bg-[#A07A25] transition-all flex items-center gap-3 disabled:opacity-50"
                   >
                     {isSubmitting ? <Loader2 className="animate-spin" /> : "Publish Article"}
                   </button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Posts Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map(i => <div key={i} className="h-64 bg-white rounded-[40px] animate-pulse" />)}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <motion.div 
                key={post.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-white rounded-[40px] shadow-sm border border-gray-100 overflow-hidden flex flex-col group hover:shadow-xl transition-all"
              >
                <div className="h-48 bg-gray-100 relative">
                  <img src={post.image} className="w-full h-full object-cover" />
                  <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md text-white text-[10px] px-3 py-1 rounded-full font-bold uppercase tracking-widest">
                    {post.category}
                  </div>
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <h3 className="text-xl font-extrabold text-gray-900 mb-4 line-clamp-2">{post.title}</h3>
                  <div className="flex items-center gap-4 text-xs font-bold text-gray-400 mb-6">
                    <span className="flex items-center gap-1"><User size={14} /> {post.author}</span>
                    <span className="flex items-center gap-1"><Calendar size={14} /> {post.date}</span>
                  </div>
                  <div className="mt-auto flex justify-between items-center pt-6 border-t border-gray-50">
                     <Link href="/blog" className="text-[#B88E2F] font-bold text-sm hover:underline">View Live</Link>
                     <button onClick={() => deletePost(post.id)} className="text-red-300 hover:text-red-500 transition-colors">
                        <Trash2 size={18} />
                     </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
