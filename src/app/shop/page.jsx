import ShopImg from "@/components/Shop/ShopImg"
import Pagi from "@/components/Shop/Pagi"
import Products1 from "@/components/Shop/Products1"
import Features from "@/components/Shop/Features"

export const metadata = {
  title: "Shop Our Collection",
  description: "Browse our extensive collection of premium furniture. Filter by category, price, and more to find the perfect piece for your home.",
};

function page() {
    return (
        <>
            <ShopImg />
            <Products1 />
            <Features />
        </>
    )
}

export default page