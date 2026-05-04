"use client";

import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Cardsidebar from "../CardSidebar/Cardsidebar";
import { useCartStore } from "@/store/useCartStore";
import ComparisonTray from "./ComparisonTray";

export default function ConditionalShell({ children }) {
  const pathname = usePathname();
  const isAuth = pathname === "/auth";
  const { isCartOpen, setCartOpen } = useCartStore();

  return (
    <>
      {!isAuth && <Navbar />}
      <main className={`flex-grow ${!isAuth ? "pt-[100px]" : ""}`}>
        {children}
      </main>
      {!isAuth && <Footer />}
      
      {/* Global Comparison Tray */}
      {!isAuth && <ComparisonTray />}
      
      {/* Global Cart Sidebar */}
      <Cardsidebar 
        isOpen={isCartOpen} 
        onClose={() => setCartOpen(false)} 
      />
    </>
  );
}
