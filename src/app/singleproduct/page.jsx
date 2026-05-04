"use client";

import Breadcrumb from "@/components/Singleproduct/Breadcrumb";
import Description from "@/components/Singleproduct/Description";
import ProductMain from "@/components/Singleproduct/ProductMain";
import Relatedproduct from "@/components/Singleproduct/Relatedproduct";
import ReviewSection from "@/components/Singleproduct/Reviews/ReviewSection";
import { useCartStore } from "@/store/useCartStore";

export default function SingleProductPage() {
  const setCartOpen = useCartStore((state) => state.setCartOpen);
  
  return (
    <div className="relative">
      <Breadcrumb />
      <ProductMain setIsCartOpen={setCartOpen} />
      <Description />
      <ReviewSection productId="asgaard-sofa" />
      <Relatedproduct />
    </div>
  );
}
