"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { cart, updateQuantity, removeFromCart } = useCart();

  if (!cart) {
    return (
      <main className="flex min-h-[60vh] items-center justify-center">
        <p className="text-sm text-black/50">Your cart is empty.</p>
      </main>
    );
  }

  if (!cart.items || cart.items.length === 0) {
    return (
      <main className="mx-auto flex min-h-[70vh] max-w-7xl items-center justify-center px-6">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-black/40">
            Your cart
          </p>

          <h1 className="mt-3 text-4xl font-black tracking-tight">
            Your cart is empty
          </h1>

          <p className="mt-4 text-black/50">
            Looks like you haven't added anything yet.
          </p>

          <Link
            href="/shop"
            className="mt-8 inline-block rounded-xl bg-black px-7 py-4 text-sm font-bold text-white transition hover:bg-black/80"
          >
            Start Shopping
          </Link>
        </div>
      </main>
    );
  }

  const subtotal = cart.items.reduce(
    (total: number, item: any) => total + item.unit_price * item.quantity,
    0,
  );

  return (
    <main className="mx-auto max-w-7xl px-6 py-12 lg:px-12 lg:py-20">
      {/* Header */}
      <div className="mb-12">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-black/40">
          Your cart
        </p>

        <h1 className="mt-2 text-4xl font-black tracking-tight">
          Shopping Cart
        </h1>

        <p className="mt-3 text-sm text-black/50">
          {cart.items.length} {cart.items.length === 1 ? "item" : "items"} in
          your cart
        </p>
      </div>

      <div className="grid gap-12 lg:grid-cols-[1fr_380px]">
        {/* Products */}
        <div className="space-y-5">
          {cart.items.map((item: any) => (
            <div key={item.id} className="flex gap-5 rounded-2xl bg-white p-5">
              {/* Image */}
              <div className="h-28 w-28 shrink-0 overflow-hidden rounded-xl bg-[#F7F7F5] sm:h-36 sm:w-36">
                {item.thumbnail && (
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="h-full w-full object-cover"
                  />
                )}
              </div>

              {/* Info */}
              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-lg font-bold">{item.title}</p>

                    {item.variant_title && (
                      <p className="mt-1 text-sm text-black/40">
                        {item.variant_title}
                      </p>
                    )}
                  </div>

                  <p className="shrink-0 font-bold">
                    €{(item.unit_price * item.quantity).toFixed(2)}
                  </p>
                </div>

                <div className="mt-auto flex items-center justify-between pt-6">
                  {/* Quantity */}
                  <div className="flex items-center rounded-lg border border-black/10 bg-[#F7F7F5]">
                    <button
                      type="button"
                      disabled={item.quantity <= 1}
                      onClick={() =>
                        item.quantity > 1 &&
                        updateQuantity(item.id, item.quantity - 1)
                      }
                      className="px-3 py-2 text-sm font-bold transition hover:bg-white disabled:opacity-30"
                    >
                      −
                    </button>

                    <span className="min-w-10 text-center text-sm font-bold">
                      {item.quantity}
                    </span>

                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="px-3 py-2 text-sm font-bold transition hover:bg-white"
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                    className="text-xs font-medium text-black/40 underline underline-offset-4 transition hover:text-red-600"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <aside className="h-fit rounded-2xl bg-white p-6 lg:sticky lg:top-32">
          <h2 className="text-lg font-bold">Order summary</h2>

          <div className="my-6 h-px bg-black/10" />

          <div className="flex justify-between text-sm">
            <span className="text-black/50">Subtotal</span>

            <span className="font-bold">€{subtotal.toFixed(2)}</span>
          </div>

          <div className="mt-3 flex justify-between text-sm">
            <span className="text-black/50">Shipping</span>

            <span className="text-black/50">Calculated at checkout</span>
          </div>

          <div className="my-6 h-px bg-black/10" />

          <div className="flex items-center justify-between">
            <span className="font-bold">Total</span>

            <span className="text-xl font-black">€{subtotal.toFixed(2)}</span>
          </div>

          <Link
            href="/checkout"
            className="mt-6 block w-full rounded-xl bg-black px-6 py-4 text-center text-sm font-bold text-white transition hover:bg-black/80"
          >
            Proceed to Checkout
          </Link>

          <Link
            href="/shop"
            className="mt-3 block text-center text-sm font-medium text-black/50 underline underline-offset-4 transition hover:text-black"
          >
            Continue Shopping
          </Link>
        </aside>
      </div>
    </main>
  );
}
