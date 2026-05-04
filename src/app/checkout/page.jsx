import Checkout from "@/components/Checkout/Checkout";
import Features from "@/components/Checkout/Features";
import Productcheckout from "@/components/Checkout/ProductCheckout";
import React from "react";

function page() {
  return (
    <div>
      <Productcheckout />
      <Checkout />
      <Features />
    </div>
  );
}

export default page;
