"use client";

import {
  PaymentElement,
  useElements,
  useStripe,
} from "@stripe/react-stripe-js";

import { useState } from "react";
import { useCart } from "@/context/CartContext";

export default function PaymentForm() {
  const stripe = useStripe();
  const elements = useElements();

  const { cart, completeCart } = useCart();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements || !cart) {
      return;
    }

    setLoading(true);
    setError("");

    const { error } = await elements.submit();

    if (error) {
      setError(error.message || "Payment failed");
      setLoading(false);
      return;
    }

    const paymentSession = cart.payment_collection?.payment_sessions?.find(
      (session: any) => session.provider_id === "pp_stripe_stripe",
    );

    const clientSecret = paymentSession?.data?.client_secret;

    if (!clientSecret) {
      setError("Stripe client secret is missing.");
      setLoading(false);
      return;
    }

    const result = await stripe.confirmPayment({
      elements,
      clientSecret,
      redirect: "if_required",
    });

    if (result.error) {
      setError(result.error.message || "Payment failed");
      setLoading(false);
      return;
    }

    try {
      const completeResponse: any = await completeCart();

      if (completeResponse?.type === "order") {
        localStorage.removeItem("cart_id");

        localStorage.setItem("last_order_id", completeResponse.order.id);

        window.location.href = "/checkout/payment/success";
        return;
      }

      setError("Payment succeeded, but the order could not be created.");
    } catch (error) {
      console.error("Error completing order:", error);
      setError("Payment succeeded, but the order could not be created.");
    }

    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-black/40">
          Checkout
        </p>

        <h1 className="mt-2 text-3xl font-black tracking-tight">Payment</h1>
      </div>

      <div className="rounded-2xl border border-black/10 bg-white p-6">
        <PaymentElement />
      </div>

      {error && (
        <div className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={!stripe || !elements || loading}
        className="w-full rounded-xl bg-black px-6 py-4 text-sm font-bold text-white transition hover:bg-black/80 disabled:cursor-not-allowed disabled:bg-black/20"
      >
        {loading ? "Processing..." : "Pay now"}
      </button>
    </form>
  );
}
