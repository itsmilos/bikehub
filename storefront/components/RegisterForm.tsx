"use client";

import { medusa } from "@/lib/medusa";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function RegisterForm() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.id]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await medusa.auth.register("customer", "emailpass", {
        email: form.email,
        password: form.password,
      });

      const customer = await medusa.store.customer.create({
        email: form.email,
        first_name: form.firstName,
        last_name: form.lastName,
      });

      const loginResult = await medusa.auth.login("customer", "emailpass", {
        email: form.email,
        password: form.password,
      });

      router.push("/account");

      console.log(loginResult);
      console.log(customer);
    } catch (error) {
      console.error("REGISTER ERROR:", error);
    }
  };

  return (
    <main>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="firstName">First Name</label>
          <input
            type="text"
            id="firstName"
            onChange={handleChange}
            value={form.firstName}
          />
        </div>
        <div>
          <label htmlFor="lastName">Last Name</label>
          <input
            type="text"
            id="lastName"
            onChange={handleChange}
            value={form.lastName}
          />
        </div>
        <div>
          <label htmlFor="email">Email</label>
          <input
            type="text"
            id="email"
            onChange={handleChange}
            value={form.email}
          />
        </div>
        <div>
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            onChange={handleChange}
            value={form.password}
          />
        </div>
        <button type="submit">Sign Up</button>
      </form>
      <Link href="/account/login">Already have an account?</Link>
    </main>
  );
}
