import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-[#f7f7f5] text-black">
        <CartProvider>
          <div className="relative min-h-screen overflow-hidden">
            {/* Mountains */}
            <div className="pointer-events-none fixed inset-0 -z-10">
              <img
                src="/background.svg"
                alt=""
                className="h-full w-full object-cover opacity-30"
              />
            </div>

            <Navbar />

            <main>{children}</main>

            <Footer />
          </div>
        </CartProvider>
      </body>
    </html>
  );
}
