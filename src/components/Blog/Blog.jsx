"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Search, User, Calendar, Tag, ChevronRight } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

function Blog() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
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
    fetchPosts();
  }, []);

  const categories = [
    { name: "Crafts", count: 2 },
    { name: "Design", count: 8 },
    { name: "Handmade", count: 7 },
    { name: "Interior", count: 1 },
    { name: "Wood", count: 6 },
  ];

  return (
    <section className="bg-white py-24 px-4 md:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16">
        {/* Left: Blog Posts */}
        <div className="lg:col-span-8 flex flex-col gap-20">
          {loading ? (
            <div className="flex flex-col gap-20">
               {[1, 2].map(i => <div key={i} className="h-[500px] bg-gray-50 rounded-3xl animate-pulse" />)}
            </div>
          ) : posts.length === 0 ? (
            <div className="text-center py-20">
               <h2 className="text-2xl font-bold text-gray-400">No blog posts found.</h2>
            </div>
          ) : (
            posts.map((post, idx) => (
              <motion.article 
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex flex-col gap-6 group"
              >
                <div className="relative aspect-[16/9] rounded-3xl overflow-hidden shadow-xl group-hover:shadow-2xl transition-all duration-500">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>

                <div className="flex flex-wrap gap-6 text-gray-400 font-bold text-sm uppercase tracking-wider">
                  <div className="flex items-center gap-2 group-hover:text-[#B88E2F] transition-colors"><User size={18} /> {post.author || post.admin}</div>
                  <div className="flex items-center gap-2 group-hover:text-[#B88E2F] transition-colors"><Calendar size={18} /> {post.date}</div>
                  <div className="flex items-center gap-2 group-hover:text-[#B88E2F] transition-colors"><Tag size={18} /> {post.category}</div>
                </div>

                <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 group-hover:text-[#B88E2F] transition-colors duration-300">
                  {post.title}
                </h2>
                <p className="text-gray-500 text-lg leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>

                <Link
                  href="#"
                  className="flex items-center gap-2 text-gray-900 font-extrabold text-lg group-hover:text-[#B88E2F] transition-all relative w-fit after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-[#B88E2F] after:transition-all group-hover:after:w-full"
                >
                  Read more <ChevronRight size={20} />
                </Link>
              </motion.article>
            ))
          )}

          {/* Pagination */}
          <div className="flex gap-4 mt-12">
            <button className="w-14 h-14 bg-[#B88E2F] text-white rounded-2xl font-bold shadow-xl">1</button>
            <button className="w-14 h-14 bg-[#F9F1E7] text-gray-900 rounded-2xl font-bold hover:bg-[#B88E2F] hover:text-white transition-all">2</button>
            <button className="w-14 h-14 bg-[#F9F1E7] text-gray-900 rounded-2xl font-bold hover:bg-[#B88E2F] hover:text-white transition-all">3</button>
            <button className="px-8 h-14 bg-[#F9F1E7] text-gray-900 rounded-2xl font-bold hover:bg-[#B88E2F] hover:text-white transition-all">Next</button>
          </div>
        </div>

        {/* Right: Sidebar */}
        <div className="lg:col-span-4 flex flex-col gap-16">
          {/* Search */}
          <div className="relative group">
            <input
              type="text"
              placeholder="Search posts..."
              className="w-full h-16 bg-gray-50 border-2 border-transparent focus:border-[#B88E2F] focus:bg-white rounded-2xl px-6 pr-12 transition-all outline-none font-medium"
            />
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#B88E2F] transition-colors" />
          </div>

          {/* Categories */}
          <div className="flex flex-col gap-8">
            <h3 className="text-2xl font-extrabold text-gray-900 tracking-tight">Categories</h3>
            <div className="flex flex-col gap-6">
              {categories.map((cat) => (
                <div
                  key={cat.name}
                  className="flex justify-between items-center group cursor-pointer"
                >
                  <span className="text-gray-500 font-bold text-lg group-hover:text-[#B88E2F] transition-colors">{cat.name}</span>
                  <span className="text-gray-400 font-medium group-hover:text-black">{cat.count}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Posts */}
          <div className="flex flex-col gap-8">
            <h3 className="text-2xl font-extrabold text-gray-900 tracking-tight">Recent Posts</h3>
            <div className="flex flex-col gap-8">
              {posts.slice(0, 5).map((post) => (
                <div key={post.id} className="flex gap-6 items-center group cursor-pointer">
                  <div className="relative w-20 h-20 rounded-2xl overflow-hidden shadow-md group-hover:shadow-xl transition-all">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <h4 className="text-sm font-bold text-gray-900 leading-snug group-hover:text-[#B88E2F] transition-colors line-clamp-2">
                      {post.title}
                    </h4>
                    <span className="text-gray-400 text-xs font-bold uppercase">{post.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Blog;
