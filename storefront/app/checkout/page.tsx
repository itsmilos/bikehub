"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { medusa } from "@/lib/medusa";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    address: "",
    city: "",
    postalCode: "",
    country: "",
  });

  const [shippingOptions, setShippingOptions] = useState<any[]>([]);
  const [selectedShipping, setSelectedShipping] = useState("");
  const [loading, setLoading] = useState(false);
  const [shippingLoading, setShippingLoading] = useState(false);
  const [error, setError] = useState("");

  const { cart, addShippingMethod, createPaymentCollection } = useCart();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.id]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!cart) return;

    setLoading(true);
    setError("");

    try {
      await medusa.store.cart.update(cart.id, {
        email: form.email,
        shipping_address: {
          first_name: form.firstName,
          last_name: form.lastName,
          address_1: form.address,
          city: form.city,
          postal_code: form.postalCode,
          country_code: form.country,
        },
      });

      setShippingLoading(true);

      const response = await medusa.store.fulfillment.listCartOptions({
        cart_id: cart.id,
      });

      setShippingOptions(response.shipping_options);
    } catch (error) {
      console.error(error);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
      setShippingLoading(false);
    }
  };

  const handleShipping = async () => {
    if (!selectedShipping) return;

    setLoading(true);
    setError("");

    try {
      await addShippingMethod(selectedShipping);
      await createPaymentCollection();

      router.push("/checkout/payment");
    } catch (error) {
      console.error(error);
      setError("Could not continue to payment.");
      setLoading(false);
    }
  };

  if (!cart) {
    return (
      <main className="flex min-h-[60vh] items-center justify-center">
        <p className="text-black/50">Loading checkout...</p>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-6 py-12 lg:px-12 lg:py-20">
      <div className="mb-12">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-black/40">
          Checkout
        </p>

        <h1 className="mt-2 text-4xl font-black tracking-tight">
          Complete your order
        </h1>
      </div>

      <div className="grid gap-12 lg:grid-cols-[1fr_380px]">
        {/* LEFT */}
        <div>
          <form onSubmit={handleSubmit} className="space-y-10">
            {/* Contact */}
            <section>
              <h2 className="text-xl font-bold">Contact information</h2>

              <div className="mt-5">
                <label htmlFor="email" className="text-sm font-medium">
                  Email
                </label>

                <input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-xl border border-black/10 bg-white px-4 py-3 outline-none transition focus:border-black"
                />
              </div>
            </section>

            {/* Address */}
            <section>
              <h2 className="text-xl font-bold">Shipping address</h2>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="firstName" className="text-sm font-medium">
                    First name
                  </label>

                  <input
                    id="firstName"
                    required
                    value={form.firstName}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-xl border border-black/10 bg-white px-4 py-3 outline-none transition focus:border-black"
                  />
                </div>

                <div>
                  <label htmlFor="lastName" className="text-sm font-medium">
                    Last name
                  </label>

                  <input
                    id="lastName"
                    required
                    value={form.lastName}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-xl border border-black/10 bg-white px-4 py-3 outline-none transition focus:border-black"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="address" className="text-sm font-medium">
                  Address
                </label>

                <input
                  id="address"
                  required
                  value={form.address}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-xl border border-black/10 bg-white px-4 py-3 outline-none transition focus:border-black"
                />
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="city" className="text-sm font-medium">
                    City
                  </label>

                  <input
                    id="city"
                    required
                    value={form.city}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-xl border border-black/10 bg-white px-4 py-3 outline-none transition focus:border-black"
                  />
                </div>

                <div>
                  <label htmlFor="postalCode" className="text-sm font-medium">
                    Postal code
                  </label>

                  <input
                    id="postalCode"
                    required
                    value={form.postalCode}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-xl border border-black/10 bg-white px-4 py-3 outline-none transition focus:border-black"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="country" className="text-sm font-medium">
                  Country
                </label>

                <input
                  id="country"
                  required
                  value={form.country}
                  onChange={handleChange}
                  placeholder="ba"
                  className="mt-2 w-full rounded-xl border border-black/10 bg-white px-4 py-3 outline-none transition focus:border-black"
                />
              </div>
            </section>

            <button
              type="submit"
              disabled={loading || shippingLoading}
              className="w-full rounded-xl bg-black px-6 py-4 text-sm font-bold text-white transition hover:bg-black/80 disabled:cursor-not-allowed disabled:bg-black/20"
            >
              {loading ? "Saving..." : "Continue to shipping"}
            </button>
          </form>

          {/* SHIPPING */}
          {shippingOptions.length > 0 && (
            <section className="mt-10 border-t border-black/10 pt-10">
              <h2 className="text-xl font-bold">Shipping method</h2>

              <div className="mt-5 space-y-3">
                {shippingOptions.map((option: any) => (
                  <label
                    key={option.id}
                    className={`flex cursor-pointer items-center justify-between rounded-xl border p-4 transition ${
                      selectedShipping === option.id
                        ? "border-black bg-white"
                        : "border-black/10 bg-white hover:border-black/30"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="shipping"
                        value={option.id}
                        checked={selectedShipping === option.id}
                        onChange={(e) => setSelectedShipping(e.target.value)}
                      />

                      <span className="text-sm font-medium">{option.name}</span>
                    </div>

                    <span className="text-sm font-bold">€{option.amount}</span>
                  </label>
                ))}
              </div>

              <button
                type="button"
                disabled={!selectedShipping || loading}
                onClick={handleShipping}
                className="mt-6 w-full rounded-xl bg-black px-6 py-4 text-sm font-bold text-white transition hover:bg-black/80 disabled:cursor-not-allowed disabled:bg-black/20"
              >
                {loading ? "Processing..." : "Continue to payment"}
              </button>
            </section>
          )}

          {error && (
            <p className="mt-5 rounded-xl bg-red-50 p-4 text-sm text-red-600">
              {error}
            </p>
          )}
        </div>

        {/* ORDER SUMMARY */}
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
