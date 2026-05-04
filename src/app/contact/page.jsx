import Contact from "@/components/Contact/Contact";
import Features from "@/components/Contact/Features";
import Productcontact from "@/components/Contact/ProductContact";
import React from "react";

export const metadata = {
  title: "Contact Us",
  description: "Have questions about our furniture or services? Get in touch with the Furniro team. We're here to help you create your dream home.",
};

function page() {
  return (
    <div>
      <Productcontact />
      <Contact />
      <Features />
    </div>
  );
}

export default page;
