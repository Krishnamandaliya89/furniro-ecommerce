import Cart from "@/components/Cart/Cart";
import Features from "@/components/Productcomparison/Features";
import Productcart from "@/components/Cart/ProductCart";
import React from "react";

function page() {
  return (
    <div>
      <Productcart />
      <Cart />
      <Features />
    </div>
  );
}

export default page;
