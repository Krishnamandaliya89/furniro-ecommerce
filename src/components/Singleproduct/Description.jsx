"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

function Description() {
  const [activeTab, setActiveTab] = useState("Description");

  const tabs = ["Description", "Additional Information", "Reviews [5]"];

  return (
    <section className="bg-white py-24 px-4 border-t border-gray-100">
      <div className="max-w-7xl mx-auto">
        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-8 md:gap-16 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`text-xl md:text-2xl font-bold transition-all relative ${
                activeTab === tab ? "text-gray-900" : "text-gray-400 hover:text-gray-600"
              }`}
            >
              {tab}
              {activeTab === tab && (
                <motion.div 
                  layoutId="activeTab"
                  className="absolute -bottom-2 left-0 right-0 h-1 bg-[#B88E2F] rounded-full"
                />
              )}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="max-w-5xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="text-gray-500 leading-relaxed text-lg"
            >
              <p>
                Embodying the raw, wayward spirit of rock ‘n’ roll, the Kilburn portable active stereo speaker takes the unmistakable look and sound of Marshall, unplugs the chords, and takes the show on the road.
              </p>
              <p className="mt-8">
                Weighing in under 7 pounds, the Kilburn is a lightweight piece of vintage styled engineering. Setting the bar as one of the loudest speakers in its class, the Kilburn is a compact, stout-hearted hero with a well-balanced audio which boasts a clear midrange and extended highs for a sound that is both articulate and pronounced. The analogue knobs allow you to fine tune the controls to your personal preferences while the guitar-influenced leather strap enables easy and stylish travel.
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Feature Images */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-[#F9F1E7] rounded-3xl overflow-hidden aspect-[16/9] flex items-center justify-center p-8 shadow-inner"
          >
            <img src="/D1.png" alt="Feature 1" className="w-full h-full object-contain" />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-[#F9F1E7] rounded-3xl overflow-hidden aspect-[16/9] flex items-center justify-center p-8 shadow-inner"
          >
            <img src="/D2.png" alt="Feature 2" className="w-full h-full object-contain" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Description;
