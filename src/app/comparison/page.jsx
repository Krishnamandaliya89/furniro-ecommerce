"use client";

import React from "react";
import { useComparisonStore } from "@/store/useComparisonStore";
import { useCartStore } from "@/store/useCartStore";
import { motion, AnimatePresence } from "framer-motion";
import { Trash2, ShoppingCart, ChevronRight, X, Info } from "lucide-react";
import Link from "next/link";

export default function ComparisonPage() {
  const { comparisonList, removeFromComparison, clearComparison } = useComparisonStore();
  const { addToCart } = useCartStore();

  const specs = [
    { label: "General", items: ["Sales Package", "Model Number", "Secondary Material", "Configuration"] },
    { label: "Product", items: ["Filling Material", "Finish Type", "Adjustable Headrest", "Maximum Load Capacity"] },
    { label: "Dimensions", items: ["Width", "Height", "Depth", "Weight"] },
    { label: "Warranty", items: ["Warranty Summary", "Warranty Service Type", "Covered in Warranty", "Not Covered in Warranty"] }
  ];

  // Mock specs data for display purposes
  const getMockValue = (productName, specName) => {
    if (specName === "Sales Package") return "1 Sectional Sofa";
    if (specName === "Model Number") return `FUR-${productName.substring(0,3).toUpperCase()}-01`;
    if (specName === "Secondary Material") return "Solid Wood";
    if (specName === "Width") return "265.32 cm";
    if (specName === "Height") return "76 cm";
    if (specName === "Warranty Summary") return "1 Year Manufacturing Warranty";
    return "Not Applicable";
  };

  return (
    <div className="min-h-screen bg-white py-20 px-4 md:px-16 font-sans">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16 border-b border-gray-100 pb-12">
          <div>
            <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-4">Product Comparison</h1>
            <div className="flex items-center gap-2 text-sm font-bold text-gray-400">
                <Link href="/" className="hover:text-black">Home</Link>
                <ChevronRight size={14} />
                <span className="text-black">Comparison</span>
            </div>
          </div>
          {comparisonList.length > 0 && (
            <button 
                onClick={clearComparison}
                className="text-red-500 font-bold text-sm hover:underline flex items-center gap-2"
            >
                <Trash2 size={16} /> Clear All
            </button>
          )}
        </div>

        {comparisonList.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 text-center">
            <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center text-gray-300 mb-8">
              <Info size={48} />
            </div>
            <h2 className="text-3xl font-extrabold text-gray-900 mb-4">Your comparison list is empty</h2>
            <p className="text-gray-400 font-medium max-w-md mb-12">Select products from our shop to compare their features and find the perfect fit for your home.</p>
            <Link href="/shop" className="bg-[#B88E2F] text-white px-12 py-4 rounded-xl font-bold shadow-xl hover:bg-[#A07A25] transition-all">
              Go to Shop
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className="p-8 text-left w-1/4 align-top">
                    <h3 className="text-2xl font-extrabold text-gray-900 leading-tight">Go to Product page for more Details</h3>
                    <Link href="/shop" className="text-[#B88E2F] font-bold underline mt-4 block">View More</Link>
                  </th>
                  {comparisonList.map((product) => (
                    <th key={product.id} className="p-8 w-1/4 align-top relative group">
                        <button 
                            onClick={() => removeFromComparison(product.id)}
                            className="absolute top-4 right-4 text-gray-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                        >
                            <X size={20} />
                        </button>
                        <div className="aspect-square bg-gray-50 rounded-3xl overflow-hidden mb-6 border border-gray-100">
                            <img src={product.image} className="w-full h-full object-cover" />
                        </div>
                        <h4 className="text-xl font-extrabold text-gray-900 mb-2">{product.name}</h4>
                        <p className="text-lg font-bold text-[#B88E2F] mb-6">Rs. {product.price}</p>
                        <button 
                            onClick={() => addToCart(product)}
                            className="w-full bg-[#B88E2F] text-white py-3 rounded-xl font-bold text-xs uppercase tracking-widest shadow-lg hover:bg-black transition-all"
                        >
                            Add to Cart
                        </button>
                    </th>
                  ))}
                  {/* Fill empty columns if less than 4 items */}
                  {[...Array(Math.max(0, 3 - comparisonList.length))].map((_, i) => (
                    <th key={i} className="p-8 w-1/4 align-top">
                        <div className="aspect-square bg-gray-50 rounded-3xl border-2 border-dashed border-gray-100 flex flex-col items-center justify-center text-gray-300 gap-4">
                            <Plus size={32} />
                            <Link href="/shop" className="text-xs font-bold uppercase tracking-widest hover:text-[#B88E2F]">Add Product</Link>
                        </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {specs.map((section) => (
                  <React.Fragment key={section.label}>
                    <tr>
                      <td colSpan={4} className="p-8 pt-16 pb-8">
                        <h3 className="text-2xl font-extrabold text-gray-900 tracking-tight">{section.label}</h3>
                      </td>
                    </tr>
                    {section.items.map((item) => (
                      <tr key={item} className="border-b border-gray-50">
                        <td className="p-8 font-bold text-gray-500 text-sm uppercase tracking-widest">{item}</td>
                        {comparisonList.map((product) => (
                          <td key={product.id} className="p-8 text-gray-900 font-medium border-l border-gray-50">
                            {getMockValue(product.name, item)}
                          </td>
                        ))}
                        {[...Array(Math.max(0, 3 - comparisonList.length))].map((_, i) => (
                          <td key={i} className="p-8 border-l border-gray-50"></td>
                        ))}
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

// Minimal Plus icon for the empty slots
function Plus({ size }) {
    return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>;
}
