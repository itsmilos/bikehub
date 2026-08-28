"use client";

import { medusa } from "@/lib/medusa";
import { useEffect, useState } from "react";
import RegisterForm from "./RegisterForm";
import { useRouter } from "next/navigation";

export default function AccountContent() {
  const [customer, setCustomer] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [orders, setOrders] = useState<any[]>([]);

  const router = useRouter();

  useEffect(() => {
    const getCustomer = async () => {
      try {
        const res = await medusa.store.customer.retrieve();

        const orderRes = await medusa.store.order.list();
        setOrders(orderRes.orders);
        setCustomer(res.customer);
      } catch (error) {
        console.error("Error fetching customer:", error);
        router.push("/account/login");
      } finally {
        setLoading(false);
      }
    };

    getCustomer();
  }, [router]);

  const handleLogout = async () => {
    try {
      await medusa.auth.logout();
      setCustomer(null);
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  if (loading) {
    return <p>Loading...</p>;
  }

  return (
    <main>
      <h1>{customer?.first_name}</h1>
      <h2>Orders</h2>
      {orders.length === 0 ? (
        <p>You have no orders yet.</p>
      ) : (
        orders.map((order: any) => (
          <div key={order.id}>
            <p>Order: {order.display_id}</p>
            <p>Total: €{order.total}</p>
            <p>Status: {order.status}</p>
          </div>
        ))
      )}
      <button onClick={handleLogout}>Logout</button>
    </main>
  );
}
