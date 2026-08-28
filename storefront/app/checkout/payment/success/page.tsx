"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function PaymentSuccessPage() {
  const [orderId, setOrderId] = useState("");

  useEffect(() => {
    const id = localStorage.getItem("last_order_id");

    if (id) {
      setOrderId(id);
    }
  }, []);

  return (
    <main className="mx-auto flex min-h-[70vh] max-w-3xl items-center justify-center px-6 py-20">
      <div className="w-full rounded-3xl bg-white p-8 text-center sm:p-12">
        {/* Success icon */}
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-black text-2xl text-white">
          ✓
        </div>

        <p className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-black/40">
          Order confirmed
        </p>

        <h1 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">
          Thank you for your order.
        </h1>

        <p className="mx-auto mt-5 max-w-lg leading-7 text-black/50">
          Your payment was successfully processed and your order has been
          received.
        </p>

        {/* Order ID */}
        {orderId && (
          <div className="mx-auto mt-8 max-w-md rounded-xl bg-[#F7F7F5] p-5">
            <p className="text-xs font-medium uppercase tracking-wider text-black/40">
              Order number
            </p>

            <p className="mt-2 break-all text-sm font-bold">{orderId}</p>
          </div>
        )}

        {/* Actions */}
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/shop"
            className="rounded-xl bg-black px-7 py-4 text-sm font-bold text-white transition hover:bg-black/80"
          >
            Continue Shopping
          </Link>

          <Link
            href="/"
            className="rounded-xl border border-black/10 bg-white px-7 py-4 text-sm font-bold transition hover:border-black"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
