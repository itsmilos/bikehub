"use client";

import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { useCart } from "@/context/CartContext";
import PaymentForm from "@/components/PaymentForm";

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PK!);

export default function PaymentPage() {
  const { cart } = useCart();

  if (!cart) {
    return (
      <main className="flex min-h-[60vh] items-center justify-center">
        <p className="text-sm text-black/50">Loading payment...</p>
      </main>
    );
  }

  const paymentSession = cart.payment_collection?.payment_sessions?.find(
    (session: any) => session.provider_id === "pp_stripe_stripe",
  );

  if (!paymentSession) {
    return (
      <main className="mx-auto flex min-h-[60vh] max-w-7xl items-center justify-center px-6">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-black/40">
            Checkout
          </p>

          <h1 className="mt-3 text-3xl font-black tracking-tight">
            Payment unavailable
          </h1>

          <p className="mt-3 text-sm text-black/50">
            Payment session has not been initialized.
          </p>
        </div>
      </main>
    );
  }

  const clientSecret = paymentSession.data?.client_secret;

  if (!clientSecret) {
    return (
      <main className="mx-auto flex min-h-[60vh] max-w-7xl items-center justify-center px-6">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-black/40">
            Checkout
          </p>

          <h1 className="mt-3 text-3xl font-black tracking-tight">
            Payment unavailable
          </h1>

          <p className="mt-3 text-sm text-black/50">
            Stripe client secret is missing.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-6 py-12 lg:px-12 lg:py-20">
      <div className="mb-12">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-black/40">
          Checkout
        </p>

        <h1 className="mt-2 text-4xl font-black tracking-tight">Payment</h1>
      </div>

      <div className="grid gap-12 lg:grid-cols-[1fr_380px]">
        {/* Payment */}
        <div>
          <Elements
            stripe={stripePromise}
            options={{
              clientSecret,
            }}
          >
            <PaymentForm />
          </Elements>
        </div>

        {/* Order summary */}
        <aside className="h-fit rounded-2xl bg-white p-6 lg:sticky lg:top-32">
          <h2 className="text-lg font-bold">Order summary</h2>

          <div className="mt-6 space-y-5">
            {cart.items?.map((item: any) => (
              <div key={item.id} className="flex gap-4">
                <div className="h-20 w-20 overflow-hidden rounded-xl bg-[#F7F7F5]">
                  {item.thumbnail && (
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="h-full w-full object-cover"
                    />
                  )}
                </div>

                <div className="flex-1">
                  <p className="text-sm font-bold">{item.title}</p>

                  <p className="mt-1 text-xs text-black/40">
                    Qty: {item.quantity}
                  </p>

                  <p className="mt-2 text-sm font-bold">€{item.unit_price}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="my-6 h-px bg-black/10" />

          <div className="flex justify-between text-sm">
            <span className="text-black/50">Subtotal</span>

            <span className="font-medium">€{cart.subtotal}</span>
          </div>

          <div className="mt-3 flex justify-between text-sm">
            <span className="text-black/50">Shipping</span>

            <span className="font-medium">€{cart.shipping_total}</span>
          </div>

          <div className="my-5 h-px bg-black/10" />

          <div className="flex items-center justify-between">
            <span className="font-bold">Total</span>

            <span className="text-xl font-black">€{cart.total}</span>
          </div>
        </aside>
      </div>
    </main>
  );
}
