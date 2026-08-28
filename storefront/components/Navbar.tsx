"use client";

import Link from "next/link";
import { Search, User, ShoppingCart } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useState } from "react";
import NavbarSearch from "./NavbarSearch";

export default function Navbar() {
  const { cart } = useCart();

  const cartCount =
    cart?.items?.reduce(
      (total: number, item: any) => total + item.quantity,
      0,
    ) ?? 0;

  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 px-100 py-5 backdrop-blur-xl border-b border-black/10">
      <nav className="flex items-center justify-between">
        <Link href="/" className="text-xl font-black">
          BIKEHUB.
        </Link>

        <ul className="hidden flex-row gap-10 md:flex">
          <li>
            <Link className="text-sm" href="/shop">
              Shop
            </Link>
          </li>

          <li>
            <Link className="text-sm" href="/shop/bikes">
              Bikes
            </Link>
          </li>

          <li>
            <Link className="text-sm" href="/shop/components">
              Components
            </Link>
          </li>

          <li>
            <Link className="text-sm" href="/shop/accessories">
              Accessories
            </Link>
          </li>
        </ul>

        <div className="flex items-center gap-5">
          <button
            onClick={() => setIsSearchOpen(true)}
            aria-label="Search"
            className="transition-opacity hover:opacity-50"
          >
            <Search size={20} strokeWidth={1.8} />
          </button>

          <NavbarSearch isOpen={isSearchOpen} />

          <Link
            href="/account"
            aria-label="Account"
            className="transition-opacity hover:opacity-50"
          >
            <User size={20} strokeWidth={1.8} />
          </Link>

          <Link
            href="/cart"
            aria-label="Cart"
            className="relative transition-opacity hover:opacity-50"
          >
            <ShoppingCart size={20} strokeWidth={1.8} />

            {cartCount > 0 && (
              <span className="absolute -right-2.5 -top-2.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-black px-1 text-[10px] font-bold text-white">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </Link>
        </div>
      </nav>
    </header>
  );
}
