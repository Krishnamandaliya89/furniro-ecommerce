"use client";

import { Clock4, MapPin, Phone, Loader2 } from "lucide-react";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

const contactSchema = z.object({
  name: z.string().min(2, "Name is too short"),
  email: z.string().email("Invalid email address"),
  subject: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      
      if (res.ok) {
        setSuccess(true);
        reset();
        setTimeout(() => setSuccess(false), 5000);
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch (err) {
      console.error(err);
      alert("Failed to connect to the server.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="bg-white py-24 px-4 md:px-12 text-gray-900">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex flex-col items-center justify-center gap-4 mb-20"
      >
        <h1 className="font-extrabold text-gray-900 text-4xl md:text-5xl tracking-tight text-center">
          Get In Touch With Us
        </h1>
        <p className="text-gray-500 max-w-2xl text-center text-lg leading-relaxed font-medium">
          For More Information About Our Product & Services. Please Feel Free To
          Drop Us An Email. Our Staff Always Be There To Help You Out.
        </p>
      </motion.div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
        {/* Left Column: Contact Info */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex flex-col gap-12"
        >
          <div className="flex gap-8 group">
            <div className="w-14 h-14 bg-[#B88E2F]/10 rounded-2xl flex items-center justify-center text-[#B88E2F] transition-colors group-hover:bg-[#B88E2F] group-hover:text-white">
              <MapPin size={28} />
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-2">Address</h2>
              <address className="text-lg text-gray-600 not-italic leading-relaxed max-w-xs font-medium">
                236 5th SE Avenue, New York NY10000, United States
              </address>
            </div>
          </div>

          <div className="flex gap-8 group">
            <div className="w-14 h-14 bg-[#B88E2F]/10 rounded-2xl flex items-center justify-center text-[#B88E2F] transition-colors group-hover:bg-[#B88E2F] group-hover:text-white">
              <Phone size={28} />
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-2">Phone</h2>
              <p className="text-lg text-gray-600 leading-relaxed font-medium">
                Mobile: +(84) 546-6789 <br /> 
                Hotline: +(84) 456-6789
              </p>
            </div>
          </div>

          <div className="flex gap-8 group">
            <div className="w-14 h-14 bg-[#B88E2F]/10 rounded-2xl flex items-center justify-center text-[#B88E2F] transition-colors group-hover:bg-[#B88E2F] group-hover:text-white">
              <Clock4 size={28} />
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-2">Working Time</h2>
              <p className="text-lg text-gray-600 leading-relaxed font-medium">
                Monday-Friday: 9:00 - 22:00 <br />
                Saturday-Sunday: 9:00 - 21:00
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Form */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-white p-8 md:p-12 rounded-3xl shadow-2xl border border-gray-50"
        >
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label className="font-bold text-gray-700">Your name</label>
              <input
                {...register("name")}
                placeholder="Abc"
                className={`w-full h-16 px-6 rounded-xl border-2 outline-none transition-all placeholder:text-gray-300 font-medium ${errors.name ? 'border-red-400' : 'border-gray-100 focus:border-[#B88E2F]'}`}
              />
              {errors.name && <span className="text-red-500 text-sm font-bold">{errors.name.message}</span>}
            </div>

            <div className="flex flex-col gap-2">
              <label className="font-bold text-gray-700">Email address</label>
              <input
                {...register("email")}
                placeholder="Abc@def.com"
                className={`w-full h-16 px-6 rounded-xl border-2 outline-none transition-all placeholder:text-gray-300 font-medium ${errors.email ? 'border-red-400' : 'border-gray-100 focus:border-[#B88E2F]'}`}
              />
              {errors.email && <span className="text-red-500 text-sm font-bold">{errors.email.message}</span>}
            </div>

            <div className="flex flex-col gap-2">
              <label className="font-bold text-gray-700">Subject</label>
              <input
                {...register("subject")}
                placeholder="Optional"
                className="w-full h-16 px-6 rounded-xl border-2 border-gray-100 focus:border-[#B88E2F] outline-none transition-all placeholder:text-gray-300 font-medium"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="font-bold text-gray-700">Message</label>
              <textarea
                {...register("message")}
                placeholder="Hi! i'd like to ask about"
                className={`w-full h-32 p-6 rounded-xl border-2 outline-none transition-all placeholder:text-gray-300 resize-none font-medium ${errors.message ? 'border-red-400' : 'border-gray-100 focus:border-[#B88E2F]'}`}
              />
              {errors.message && <span className="text-red-500 text-sm font-bold">{errors.message.message}</span>}
            </div>

            <AnimatePresence>
                {success && (
                    <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="bg-green-50 text-green-600 p-4 rounded-xl font-bold text-center border border-green-100"
                    >
                        Message sent successfully! We'll get back to you soon.
                    </motion.div>
                )}
            </AnimatePresence>

            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-[#B88E2F] text-white py-5 px-16 rounded-xl font-bold hover:bg-[#A07A25] transition-all transform hover:scale-105 active:scale-95 shadow-xl mt-4 w-full md:w-fit flex items-center justify-center gap-3 disabled:opacity-70 disabled:scale-100"
            >
              {isSubmitting ? (
                  <>
                    <Loader2 className="animate-spin" />
                    Sending...
                  </>
              ) : "Submit"}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}

export default Contact;
