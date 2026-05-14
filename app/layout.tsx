// IronForge Tactical Arms — Full e-commerce site
// Routes: / /shop /shop/[slug] /cart /checkout /order-confirmation /login /register /account /account/orders /about /contact /faq
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AgeVerificationModal from "@/components/AgeVerificationModal";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import { AuthProvider } from "@/context/AuthContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "IronForge Tactical Arms | Premium Weapons & Gear",
  description:
    "America's premier tactical arms dealer. Shop firearms, knives, ammunition, and tactical accessories. FFL licensed. Must be 18+ to purchase.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className + " bg-[#0d0d0d] text-white min-h-screen flex flex-col"}>
        <AuthProvider>
          <CartProvider>
            <WishlistProvider>
              <AgeVerificationModal />
              <Navbar />
              <main className="flex-1">{children}</main>
              <Footer />
            </WishlistProvider>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
