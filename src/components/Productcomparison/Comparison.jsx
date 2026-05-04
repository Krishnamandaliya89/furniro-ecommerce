"use client";

import Link from "next/link";
import React from "react";
import { motion } from "framer-motion";
import { ChevronDown, Star } from "lucide-react";

function Comparison() {
  const sections = [
    {
      title: "General",
      data: [
        { label: "Sales Package", p1: "1 sectional sofa", p2: "1 Three Seater, 2 Single Seater" },
        { label: "Model Number", p1: "TFCBUGRBL6SRHS", p2: "DTUBLIGRBL568" },
        { label: "Secondary Material", p1: "Solid Wood", p2: "Solid Wood" },
        { label: "Configuration", p1: "L-shaped", p2: "L-shaped" },
        { label: "Upholstery Material", p1: "Fabric + Cotton", p2: "Fabric + Cotton" },
        { label: "Upholstery Color", p1: "Bright Grey & Lion", p2: "Bright Grey & Lion" },
      ]
    },
    {
      title: "Product",
      data: [
        { label: "Filling Material", p1: "Foam", p2: "Matte" },
        { label: "Finish Type", p1: "Bright Grey & Lion", p2: "Bright Grey & Lion" },
        { label: "Adjustable Headrest", p1: "No", p2: "yes" },
        { label: "Maximum Load Capacity", p1: "280 KG", p2: "300 KG" },
        { label: "Origin of Manufacture", p1: "India", p2: "India" },
      ]
    },
    {
      title: "Dimensions",
      data: [
        { label: "Width", p1: "265.32 cm", p2: "265.32 cm" },
        { label: "Height", p1: "76 cm", p2: "76 cm" },
        { label: "Depth", p1: "167.76 cm", p2: "167.76 cm" },
        { label: "Weight", p1: "45 KG", p2: "65 KG" },
        { label: "Seat Height", p1: "41.52 cm", p2: "41.52 cm" },
        { label: "Leg Height", p1: "5.46 cm", p2: "5.46 cm" },
      ]
    },
    {
      title: "Warranty",
      data: [
        { label: "Warranty Summary", p1: "1 Year Manufacturing Warranty", p2: "1.2 Year Manufacturing Warranty" },
        { label: "Warranty Service Type", p1: "For Warranty Claims or Any Product Related Issues Please Email at operations@trevifurniture.com", p2: "For Warranty Claims or Any Product Related Issues Please Email at support@xyz.com" },
        { label: "Covered in Warranty", p1: "Warranty Against Manufacturing Defect", p2: "Warranty of the product is limited to manufacturing defects only." },
        { label: "Not Covered in Warranty", p1: "The Warranty Does Not Cover Damages Due To Usage Of The Product Beyond Its Intended Use And Wear & Tear In The Natural Course Of Product Usage.", p2: "The Warranty Does Not Cover Damages Due To Usage Of The Product Beyond Its Intended Use And Wear & Tear In The Natural Course Of Product Usage." },
        { label: "Domestic Warranty", p1: "1 Year", p2: "3 Months" },
      ]
    }
  ];

  return (
    <section className="bg-white py-24 px-4 md:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20 items-start">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col gap-6"
          >
            <h3 className="text-3xl font-extrabold text-gray-900 leading-tight">
              Go to Product page for more Products
            </h3>
            <Link
              href="/shop"
              className="text-gray-400 font-bold border-b-2 border-gray-400 w-fit hover:text-[#B88E2F] hover:border-[#B88E2F] transition-all pb-1"
            >
              View More
            </Link>
          </motion.div>

          {[1, 2].map((idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="flex flex-col gap-6"
            >
              <div className="bg-[#F9F1E7] rounded-3xl p-6 aspect-square flex items-center justify-center shadow-inner group">
                <img
                  src="/sp1.png"
                  alt="Product"
                  className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="px-2">
                <h2 className="text-2xl font-bold text-gray-900">{idx === 1 ? "Asgaard Sofa" : "Outdoor Sofa Set"}</h2>
                <p className="text-xl font-bold text-gray-600 mt-2">Rs. {idx === 1 ? "250,000.00" : "224,000.00"}</p>
                <div className="flex items-center gap-2 mt-4">
                  <span className="font-bold text-gray-900">{idx === 1 ? "4.7" : "4.2"}</span>
                  <div className="flex text-yellow-400">
                    {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={16} fill="currentColor" />)}
                  </div>
                  <div className="w-[1px] h-4 bg-gray-300 mx-2" />
                  <span className="text-gray-400 text-sm font-bold uppercase tracking-wider">204 Reviews</span>
                </div>
              </div>
            </motion.div>
          ))}

          <div className="flex flex-col gap-6 h-full justify-center">
            <h2 className="text-2xl font-extrabold text-gray-900">Add A Product</h2>
            <div className="relative group">
              <select className="w-full bg-[#B88E2F] text-white px-8 h-16 rounded-2xl appearance-none cursor-pointer font-bold shadow-xl hover:bg-[#A07A25] transition-all outline-none">
                <option>Choose a Product</option>
                <option>Asgaard Sofa</option>
                <option>Outdoor Sofa</option>
              </select>
              <ChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 text-white pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="border-t border-gray-100">
          {sections.map((section, sIdx) => (
            <motion.div 
              key={sIdx}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="mt-12"
            >
              <h4 className="text-2xl font-extrabold text-gray-900 mb-8 border-l-4 border-[#B88E2F] pl-6 uppercase tracking-widest">{section.title}</h4>
              <div className="flex flex-col">
                {section.data.map((item, dIdx) => (
                  <div key={dIdx} className="grid grid-cols-1 md:grid-cols-3 gap-8 py-6 border-b border-gray-50 items-center hover:bg-gray-50/50 transition-colors px-6 rounded-xl">
                    <div className="font-bold text-gray-400 uppercase tracking-wider text-sm">{item.label}</div>
                    <div className="text-gray-900 font-bold leading-relaxed">{item.p1}</div>
                    <div className="text-gray-900 font-bold leading-relaxed">{item.p2}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
          
          {/* Action Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-16 px-6">
            <div />
            <div className="flex justify-center md:justify-start">
              <button className="bg-[#B88E2F] text-white px-12 py-5 font-extrabold text-lg rounded-2xl hover:bg-[#A07A25] transition-all transform hover:scale-105 active:scale-95 shadow-2xl">
                Add To Cart
              </button>
            </div>
            <div className="flex justify-center md:justify-start">
              <button className="bg-[#B88E2F] text-white px-12 py-5 font-extrabold text-lg rounded-2xl hover:bg-[#A07A25] transition-all transform hover:scale-105 active:scale-95 shadow-2xl">
                Add To Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Comparison;
