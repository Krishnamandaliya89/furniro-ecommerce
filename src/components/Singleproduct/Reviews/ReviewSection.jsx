"use client";

import React, { useState, useEffect } from "react";
import { Star, User, Send, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import Link from "next/link";

export default function ReviewSection({ productId }) {
  const { user } = useAuth();
  const [mounted, setMounted] = useState(false);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [hoverRating, setHoverRating] = useState(0);

  const fetchReviews = async () => {
    try {
      const res = await fetch(`/api/reviews?productId=${productId}`);
      const data = await res.json();
      setReviews(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setMounted(true);
    fetchReviews();
  }, [productId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return alert("Please login to post a review!");
    if (!comment.trim()) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId,
          userName: user.name,
          rating,
          comment
        })
      });

      if (res.ok) {
        setComment("");
        setRating(5);
        fetchReviews();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mt-24 max-w-7xl mx-auto px-4 md:px-0">
      <div className="flex flex-col md:flex-row gap-16">
        {/* Left: Reviews List */}
        <div className="flex-1">
          <div className="flex items-center gap-4 mb-10">
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Customer Reviews</h2>
            <span className="bg-[#B88E2F] text-white px-3 py-1 rounded-full text-sm font-bold">
              {reviews.length}
            </span>
          </div>

          <div className="space-y-8">
            {loading ? (
              Array.from({ length: 2 }).map((_, i) => (
                <div key={i} className="h-32 bg-gray-50 rounded-2xl animate-pulse" />
              ))
            ) : reviews.length === 0 ? (
              <p className="text-gray-400 font-medium italic">No reviews yet. Be the first to share your experience!</p>
            ) : (
              reviews.map((rev, idx) => (
                <motion.div 
                  key={rev.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white p-8 rounded-3xl shadow-sm border border-gray-50 hover:shadow-xl transition-all"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-[#F9F1E7] rounded-full flex items-center justify-center text-[#B88E2F] font-bold">
                        {rev.userName.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900">{rev.userName}</h4>
                        <p className="text-xs text-gray-400 font-medium">
                          {new Date(rev.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex text-yellow-400">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} size={14} fill={i < rev.rating ? "currentColor" : "none"} stroke="currentColor" />
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-600 leading-relaxed font-medium">{rev.comment}</p>
                </motion.div>
              ))
            )}
          </div>
        </div>

        {/* Right: Post a Review */}
        <div className="lg:w-[400px]">
          <div className="bg-gray-50 p-10 rounded-3xl border border-gray-100 sticky top-32">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">Share your thoughts</h3>
            
            {!mounted ? (
              <div className="h-48 bg-white/50 animate-pulse rounded-2xl" />
            ) : user ? (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div>
                  <label className="text-sm font-bold text-gray-400 uppercase tracking-widest block mb-4">Rating</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        className="transition-transform active:scale-90"
                      >
                        <Star 
                          size={28} 
                          className={star <= (hoverRating || rating) ? "text-yellow-400" : "text-gray-300"}
                          fill={star <= (hoverRating || rating) ? "currentColor" : "none"}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-sm font-bold text-gray-400 uppercase tracking-widest block mb-4">Your Review</label>
                  <textarea
                    required
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="What did you like or dislike?"
                    className="w-full h-32 p-5 rounded-2xl border-2 border-transparent focus:border-[#B88E2F] focus:bg-white outline-none transition-all resize-none font-medium bg-white shadow-inner"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-[#B88E2F] text-white py-4 rounded-xl font-bold shadow-xl hover:bg-[#A07A25] transition-all transform hover:scale-105 active:scale-95 flex items-center justify-center gap-3 disabled:opacity-70 disabled:scale-100"
                >
                  {submitting ? <Loader2 className="animate-spin" /> : <Send size={18} />}
                  Post Review
                </button>
              </form>
            ) : (
              <div className="text-center py-6 flex flex-col gap-4">
                <p className="text-gray-500 font-medium">Please sign in to leave a review.</p>
                <Link href="/auth">
                  <button className="text-[#B88E2F] font-bold hover:underline">Sign In Now</button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
