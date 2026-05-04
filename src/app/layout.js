import { Poppins } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import ConditionalShell from "@/components/common/ConditionalShell";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata = {
  title: {
    default: "Furniro | Premium Furniture for Your Home",
    template: "%s | Furniro"
  },
  description: "Furniro is a high-end furniture e-commerce platform offering curated pieces for modern living. Explore our collection of sofas, chairs, and tables.",
  keywords: ["furniture", "interior design", "sofa", "luxury home", "furniro"],
  authors: [{ name: "Furniro Team" }],
  openGraph: {
    title: "Furniro | Premium Furniture",
    description: "Where Comfort Meets Elegance. Discover high-quality furniture for every room.",
    url: "https://furniro.com",
    siteName: "Furniro",
    images: [
      {
        url: "/og-image.jpg", // You should create this image
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Furniro | Premium Furniture",
    description: "Curated furniture pieces for the modern home.",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${poppins.className} min-h-screen flex flex-col antialiased`}>
        <AuthProvider>
          <ConditionalShell>{children}</ConditionalShell>
        </AuthProvider>
      </body>
    </html>
  );
}
