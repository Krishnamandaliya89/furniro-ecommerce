import Link from "next/link";
import React from "react";
import Image from "next/image";

function Productcheckout() {
  return (
    <div className="relative w-full h-[316px]">
      <Image
        src="/s1.jpg"
        alt="Product comparison banner"
        fill
        priority
        className="object-cover blur-[2px]"
      />
      {/* <img src="/s1.jpg" className="w-full h-full object-cover blur-[2px]" /> */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center w-[126px] h-[98px] text-black mx-auto my-auto">
        <h2 className="text-4xl font-semibold w-[502px]">CheckOut</h2>
        <p className="font-semibold mt-2 flex gap-2">
          <Link href="/cart" className="hover:text-yellow-600">
            Cart
          </Link>
          <span>/</span>
          <span>CheckOut</span>
        </p>
      </div>
    </div>
  );
}

export default Productcheckout;
