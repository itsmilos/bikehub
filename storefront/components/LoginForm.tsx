"use client";

import { medusa } from "@/lib/medusa";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginForm() {
  const [form, setForm] = useState({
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
      const res = await medusa.auth.login("customer", "emailpass", {
        email: form.email,
        password: form.password,
      });

      router.push("/account");
      console.log(res);
    } catch (error) {
      console.error("LOGIN ERROR:", error);
    }
  };

  return (
    <main>
      <form onSubmit={handleSubmit}>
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
        <button type="submit">Sign In</button>
      </form>
      <Link href="/account/register">Don't have an account?</Link>
    </main>
  );
}
