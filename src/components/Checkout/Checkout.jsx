"use client";

import { ChevronDown, Loader2 } from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useCartStore } from "@/store/useCartStore";
import { useRouter } from "next/navigation";

const checkoutSchema = z.object({
  firstName: z.string().min(2, "First name is too short"),
  lastName: z.string().min(2, "Last name is too short"),
  country: z.string().min(1, "Please select a country"),
  streetAddress: z.string().min(5, "Address is too short"),
  city: z.string().min(2, "City is too short"),
  province: z.string().min(1, "Please select a province"),
  zipCode: z.string().min(4, "Invalid ZIP code"),
  phone: z.string().min(10, "Invalid phone number"),
  email: z.string().email("Invalid email address"),
  paymentMethod: z.enum(["bank", "cod"]),
});

function Checkout() {
  const { cart, getCartTotal, clearCart } = useCartStore();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      country: "Sri Lanka",
      province: "Western Province",
      paymentMethod: "bank",
    },
  });

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, items: cart, total: getCartTotal() }),
      });

      const result = await response.json();

      if (result.success) {
        clearCart();
        alert(`Order ${result.orderId} placed successfully!`);
        router.push("/");
      } else {
        alert("Failed to place order. Please try again.");
      }
    } catch (error) {
      console.error("Order Error:", error);
      alert("Something went wrong. Please check your connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (cart.length === 0 && !isSubmitting) {
      return (
          <div className="min-h-[60vh] flex flex-col items-center justify-center gap-6">
              <h2 className="text-3xl font-extrabold">Your cart is empty</h2>
              <Link href="/shop" className="text-[#B88E2F] font-bold hover:underline">Return to shop</Link>
          </div>
      );
  }

  return (
    <section className="bg-white py-24 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Left: Billing Details */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col gap-10"
          >
            <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">Billing details</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-3">
                <label className="font-bold text-gray-700">First Name</label>
                <input 
                  {...register("firstName")}
                  className={`h-16 px-6 rounded-xl border-2 outline-none transition-all ${errors.firstName ? 'border-red-400' : 'border-gray-100 focus:border-[#B88E2F]'}`} 
                />
                {errors.firstName && <span className="text-red-500 text-sm font-bold">{errors.firstName.message}</span>}
              </div>
              <div className="flex flex-col gap-3">
                <label className="font-bold text-gray-700">Last Name</label>
                <input 
                  {...register("lastName")}
                  className={`h-16 px-6 rounded-xl border-2 outline-none transition-all ${errors.lastName ? 'border-red-400' : 'border-gray-100 focus:border-[#B88E2F]'}`} 
                />
                {errors.lastName && <span className="text-red-500 text-sm font-bold">{errors.lastName.message}</span>}
              </div>

              <div className="flex flex-col gap-3 md:col-span-2">
                <label className="font-bold text-gray-700">Country / Region</label>
                <div className="relative">
                  <select 
                    {...register("country")}
                    className="w-full h-16 px-6 rounded-xl border-2 border-gray-100 focus:border-[#B88E2F] outline-none transition-all appearance-none bg-white font-medium text-gray-500"
                  >
                    <option value="Sri Lanka">Sri Lanka</option>
                    <option value="India">India</option>
                    <option value="USA">USA</option>
                  </select>
                  <ChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
              </div>

              <div className="flex flex-col gap-3 md:col-span-2">
                <label className="font-bold text-gray-700">Street address</label>
                <input 
                  {...register("streetAddress")}
                  className={`h-16 px-6 rounded-xl border-2 outline-none transition-all ${errors.streetAddress ? 'border-red-400' : 'border-gray-100 focus:border-[#B88E2F]'}`} 
                />
                {errors.streetAddress && <span className="text-red-500 text-sm font-bold">{errors.streetAddress.message}</span>}
              </div>

              <div className="flex flex-col gap-3 md:col-span-2">
                <label className="font-bold text-gray-700">Town / City</label>
                <input 
                  {...register("city")}
                  className={`h-16 px-6 rounded-xl border-2 outline-none transition-all ${errors.city ? 'border-red-400' : 'border-gray-100 focus:border-[#B88E2F]'}`} 
                />
                {errors.city && <span className="text-red-500 text-sm font-bold">{errors.city.message}</span>}
              </div>

              <div className="flex flex-col gap-3 md:col-span-2">
                <label className="font-bold text-gray-700">Province</label>
                <div className="relative">
                  <select 
                    {...register("province")}
                    className="w-full h-16 px-6 rounded-xl border-2 border-gray-100 focus:border-[#B88E2F] outline-none transition-all appearance-none bg-white font-medium text-gray-500"
                  >
                    <option value="Western Province">Western Province</option>
                    <option value="Central Province">Central Province</option>
                  </select>
                  <ChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
              </div>

              <div className="flex flex-col gap-3 md:col-span-2">
                <label className="font-bold text-gray-700">ZIP code</label>
                <input 
                  {...register("zipCode")}
                  className={`h-16 px-6 rounded-xl border-2 outline-none transition-all ${errors.zipCode ? 'border-red-400' : 'border-gray-100 focus:border-[#B88E2F]'}`} 
                />
                {errors.zipCode && <span className="text-red-500 text-sm font-bold">{errors.zipCode.message}</span>}
              </div>

              <div className="flex flex-col gap-3 md:col-span-2">
                <label className="font-bold text-gray-700">Phone</label>
                <input 
                  {...register("phone")}
                  type="tel" 
                  className={`h-16 px-6 rounded-xl border-2 outline-none transition-all ${errors.phone ? 'border-red-400' : 'border-gray-100 focus:border-[#B88E2F]'}`} 
                />
                {errors.phone && <span className="text-red-500 text-sm font-bold">{errors.phone.message}</span>}
              </div>

              <div className="flex flex-col gap-3 md:col-span-2">
                <label className="font-bold text-gray-700">Email address</label>
                <input 
                  {...register("email")}
                  type="email" 
                  className={`h-16 px-6 rounded-xl border-2 outline-none transition-all ${errors.email ? 'border-red-400' : 'border-gray-100 focus:border-[#B88E2F]'}`} 
                />
                {errors.email && <span className="text-red-500 text-sm font-bold">{errors.email.message}</span>}
              </div>
            </div>
          </motion.div>

          {/* Right: Order Summary */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-gray-50 p-8 md:p-12 rounded-3xl h-fit shadow-inner border border-gray-100"
          >
            <div className="flex flex-col gap-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-900">Product</h2>
                <h2 className="text-2xl font-bold text-gray-900">Subtotal</h2>
              </div>
              
              <div className="flex flex-col gap-4 max-h-[300px] overflow-y-auto pr-4 custom-scrollbar">
                {cart.map((item) => (
                  <div key={item.id} className="flex justify-between items-center text-lg">
                    <div className="flex items-center gap-3">
                      <span className="text-gray-400 font-medium">{item.name}</span>
                      <span className="text-xs bg-gray-200 px-2 py-0.5 rounded-full font-bold">x {item.quantity}</span>
                    </div>
                    <span className="font-medium text-gray-600">{item.price}</span>
                  </div>
                ))}
              </div>

              <div className="flex justify-between items-center text-lg pt-6 border-t border-gray-200">
                <span className="font-bold text-gray-900">Subtotal</span>
                <span className="font-medium text-gray-600">Rs. {getCartTotal().toLocaleString()}</span>
              </div>

              <div className="flex justify-between items-center text-xl pt-4">
                <span className="font-bold text-gray-900">Total</span>
                <span className="text-3xl font-extrabold text-[#B88E2F]">Rs. {getCartTotal().toLocaleString()}</span>
              </div>
            </div>

            <hr className="my-10 border-gray-200" />

            {/* Payment Methods */}
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-4">
                <label className="flex items-center gap-4 cursor-pointer group">
                  <input 
                    {...register("paymentMethod")}
                    type="radio" 
                    value="bank" 
                    className="w-4 h-4 accent-black" 
                  />
                  <span className={`font-bold transition-colors ${errors.paymentMethod ? 'text-red-500' : 'text-gray-400 group-hover:text-black'}`}>Direct Bank Transfer</span>
                </label>
                <AnimatePresence>
                    {/* Only show desc if bank is selected? Actually original had one desc shown by default. */}
                    <motion.p 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="text-gray-400 leading-relaxed text-justify font-medium text-sm"
                    >
                        Make your payment directly into our bank account. Please use your Order ID as the payment reference. Your order will not be shipped until the funds have cleared in our account.
                    </motion.p>
                </AnimatePresence>

                <label className="flex items-center gap-4 cursor-pointer group">
                  <input 
                    {...register("paymentMethod")}
                    type="radio" 
                    value="cod" 
                    className="w-4 h-4 accent-black" 
                  />
                  <span className={`font-bold transition-colors ${errors.paymentMethod ? 'text-red-500' : 'text-gray-400 group-hover:text-black'}`}>Cash On Delivery</span>
                </label>
              </div>

              <p className="mt-4 text-gray-600 leading-relaxed text-sm font-medium">
                Your personal data will be used to support your experience throughout this website, to manage access to your account, and for other purposes described in our <span className="font-extrabold text-black hover:underline cursor-pointer">privacy policy.</span>
              </p>

              <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full h-16 bg-black text-white font-extrabold text-xl rounded-2xl hover:bg-[#B88E2F] transition-all shadow-xl active:scale-95 mt-8 flex items-center justify-center gap-3 disabled:opacity-70 disabled:scale-100"
              >
                {isSubmitting ? (
                    <>
                        <Loader2 className="animate-spin" />
                        Processing...
                    </>
                ) : "Place order"}
              </button>
            </div>
          </motion.div>
        </form>
      </div>
    </section>
  );
}

export default Checkout;
