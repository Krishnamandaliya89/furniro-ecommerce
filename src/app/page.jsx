import Hero from "@/components/Home/Hero";
import BrowseRange from "@/components/Home/BrowseRange";
import Products from "@/components/Home/Products";
import RoomsSection from "@/components/Home/RoomsSection";
import ShareSection from "@/components/Home/ShareSection";

export default function Home() {
  return (
    <main className="bg-white">
      <Hero />
      <BrowseRange />
      <Products />
      <RoomsSection />
      <ShareSection />
    </main>
  )
}
