"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, EyeOff, Mail, Lock, User, ArrowRight, Check, ChevronLeft } from "lucide-react";

export default function AuthPage() {
  const [mode, setMode] = useState("login");
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });

  const { login, signup } = useAuth();
  const router = useRouter();

  function handleChange(e) {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
    setError("");
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(""); setSuccess(""); setSubmitting(true);
    if (mode === "signup") {
      if (!form.name.trim()) return done("Please enter your full name.");
      if (!form.email.trim()) return done("Please enter your email address.");
      if (form.password.length < 6) return done("Password must be at least 6 characters.");
      if (form.password !== form.confirm) return done("Passwords do not match.");
      const r = await signup({ name: form.name, email: form.email, password: form.password });
      if (!r.ok) return done(r.error);
      setSuccess("Account created! Redirecting you…");
    } else {
      if (!form.email.trim() || !form.password) return done("Please fill in all fields.");
      const r = await login({ email: form.email, password: form.password });
      if (!r.ok) return done(r.error);
      setSuccess("Welcome back! Redirecting you…");
    }
    setTimeout(() => router.push("/"), 1300);
    setSubmitting(false);
  }

  function done(msg) { setError(msg); setSubmitting(false); }

  function switchMode(m) {
    setMode(m); setError(""); setSuccess("");
    setForm({ name: "", email: "", password: "", confirm: "" });
  }

  const pwStrength = (p) => {
    if (!p) return 0;
    let s = 0;
    if (p.length >= 6) s++;
    if (/[A-Z]/.test(p)) s++;
    if (/[0-9]/.test(p)) s++;
    if (/[^A-Za-z0-9]/.test(p)) s++;
    return s;
  };
  const str = pwStrength(form.password);
  const strColors = ["", "#ef4444", "#f97316", "#eab308", "#22c55e"];
  const strLabels = ["", "Weak", "Fair", "Good", "Strong"];

  return (
    <div className="min-h-screen flex bg-[#FAF3EA] overflow-hidden">
        {/* Left Panel: Brand Experience */}
        <motion.div 
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="hidden lg:flex flex-col justify-between w-1/2 p-16 relative overflow-hidden"
        >
            {/* Background Image with Dark Overlay */}
            <div className="absolute inset-0 z-0">
                <img 
                    src="/Hero.img.jpg" 
                    alt="Interior" 
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />
            </div>

            <div className="relative z-10">
                <Link href="/" className="flex items-center gap-3 group">
                    <img src="/icon.png" alt="Logo" className="w-10 h-10 group-hover:rotate-12 transition-transform" />
                    <span className="text-2xl font-extrabold text-white tracking-tight">Furniro.</span>
                </Link>
            </div>

            <div className="relative z-10">
                <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="text-[#B88E2F] font-bold uppercase tracking-[0.3em] mb-4"
                >
                    Premium Quality
                </motion.p>
                <motion.h2 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="text-6xl font-extrabold text-white leading-tight mb-8"
                >
                    Where Comfort <br /> Meets <span className="text-[#B88E2F]">Elegance</span>
                </motion.h2>
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="grid grid-cols-2 gap-8 pt-12 border-t border-white/20"
                >
                    <div>
                        <p className="text-3xl font-bold text-white">12k+</p>
                        <p className="text-white/60 text-sm font-medium">Happy Homes</p>
                    </div>
                    <div>
                        <p className="text-3xl font-bold text-white">4.9★</p>
                        <p className="text-white/60 text-sm font-medium">Average Rating</p>
                    </div>
                </motion.div>
            </div>
        </motion.div>

        {/* Right Panel: Form */}
        <motion.div 
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-white"
        >
            <div className="w-full max-w-md">
                <Link href="/" className="flex items-center gap-2 text-gray-400 hover:text-[#B88E2F] font-bold mb-12 transition-all group">
                    <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> Back to store
                </Link>

                <div className="mb-12">
                    <div className="flex bg-gray-100 p-1 rounded-2xl mb-10">
                        <button 
                            onClick={() => switchMode("login")}
                            className={`flex-1 py-3 rounded-xl font-bold transition-all ${mode === "login" ? "bg-white text-black shadow-lg" : "text-gray-400 hover:text-gray-600"}`}
                        >
                            Sign In
                        </button>
                        <button 
                            onClick={() => switchMode("signup")}
                            className={`flex-1 py-3 rounded-xl font-bold transition-all ${mode === "signup" ? "bg-white text-black shadow-lg" : "text-gray-400 hover:text-gray-600"}`}
                        >
                            Create Account
                        </button>
                    </div>

                    <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-2">
                        {mode === "login" ? "Welcome Back" : "Join Furniro"}
                    </h1>
                    <p className="text-gray-500 font-medium">
                        {mode === "login" ? "Enter your credentials to access your account" : "Sign up for exclusive offers and faster checkout"}
                    </p>
                </div>

                <AnimatePresence mode="wait">
                    <motion.form 
                        key={mode}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        onSubmit={handleSubmit}
                        className="flex flex-col gap-6"
                    >
                        {mode === "signup" && (
                            <div className="flex flex-col gap-2">
                                <label className="font-bold text-gray-700 text-sm uppercase tracking-wider">Full Name</label>
                                <div className="relative">
                                    <User size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" />
                                    <input 
                                        name="name"
                                        type="text" 
                                        placeholder="John Doe"
                                        value={form.name}
                                        onChange={handleChange}
                                        className="w-full h-14 pl-12 pr-6 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-[#B88E2F] focus:bg-white outline-none transition-all font-medium"
                                    />
                                </div>
                            </div>
                        )}

                        <div className="flex flex-col gap-2">
                            <label className="font-bold text-gray-700 text-sm uppercase tracking-wider">Email Address</label>
                            <div className="relative">
                                <Mail size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" />
                                <input 
                                    name="email"
                                    type="email" 
                                    placeholder="you@example.com"
                                    value={form.email}
                                    onChange={handleChange}
                                    className="w-full h-14 pl-12 pr-6 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-[#B88E2F] focus:bg-white outline-none transition-all font-medium"
                                />
                            </div>
                        </div>

                        <div className="flex flex-col gap-2">
                            <label className="font-bold text-gray-700 text-sm uppercase tracking-wider">Password</label>
                            <div className="relative">
                                <Lock size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" />
                                <input 
                                    name="password"
                                    type={showPass ? "text" : "password"} 
                                    placeholder="••••••••"
                                    value={form.password}
                                    onChange={handleChange}
                                    className="w-full h-14 pl-12 pr-12 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-[#B88E2F] focus:bg-white outline-none transition-all font-medium"
                                />
                                <button 
                                    type="button"
                                    onClick={() => setShowPass(!showPass)}
                                    className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black transition-colors"
                                >
                                    {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                            {mode === "signup" && form.password && (
                                <div className="mt-2">
                                    <div className="flex gap-1 h-1.5 rounded-full overflow-hidden bg-gray-100">
                                        {[1,2,3,4].map(i => (
                                            <div key={i} className={`flex-1 transition-all duration-500 ${i <= str ? "bg-[#B88E2F]" : ""}`} />
                                        ))}
                                    </div>
                                    <p className="text-[10px] font-bold text-gray-400 uppercase mt-1 tracking-widest">{strLabels[str]}</p>
                                </div>
                            )}
                        </div>

                        {mode === "signup" && (
                            <div className="flex flex-col gap-2">
                                <label className="font-bold text-gray-700 text-sm uppercase tracking-wider">Confirm Password</label>
                                <div className="relative">
                                    <Lock size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" />
                                    <input 
                                        name="confirm"
                                        type={showConfirm ? "text" : "password"} 
                                        placeholder="••••••••"
                                        value={form.confirm}
                                        onChange={handleChange}
                                        className="w-full h-14 pl-12 pr-12 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-[#B88E2F] focus:bg-white outline-none transition-all font-medium"
                                    />
                                    <button 
                                        type="button"
                                        onClick={() => setShowConfirm(!showConfirm)}
                                        className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black transition-colors"
                                    >
                                        {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                            </div>
                        )}

                        {error && (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-red-50 text-red-500 p-4 rounded-xl text-sm font-bold border border-red-100">
                                {error}
                            </motion.div>
                        )}
                        {success && (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-green-50 text-green-500 p-4 rounded-xl text-sm font-bold border border-green-100">
                                {success}
                            </motion.div>
                        )}

                        <button 
                            type="submit" 
                            disabled={submitting}
                            className="w-full h-16 bg-[#B88E2F] text-white font-extrabold text-xl rounded-2xl shadow-xl hover:bg-[#A07A25] transition-all transform hover:scale-[1.02] active:scale-95 disabled:opacity-50 disabled:scale-100 flex items-center justify-center gap-3"
                        >
                            {submitting ? "Processing..." : mode === "login" ? "Sign In" : "Create Account"}
                            {!submitting && <ArrowRight size={20} />}
                        </button>
                    </motion.form>
                </AnimatePresence>

                <p className="text-center mt-10 text-gray-500 font-bold">
                    {mode === "login" ? "Don't have an account?" : "Already have an account?"} 
                    <button 
                        onClick={() => switchMode(mode === "login" ? "signup" : "login")}
                        className="ml-2 text-[#B88E2F] hover:underline"
                    >
                        {mode === "login" ? "Sign up" : "Sign in"}
                    </button>
                </p>
            </div>
        </motion.div>
    </div>
  );
}
