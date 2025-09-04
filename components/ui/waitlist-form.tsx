"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function WaitlistForm() {
  const [status, setStatus] = useState<"idle" | "ok" | "err">("idle");

  async function onSubmit(formData: FormData) {
    const email = String(formData.get("email") || "");
    if (!email) return;

    try {
      const id = process.env.NEXT_PUBLIC_FORMSPREE_ID;
      if (!id) {
        setStatus("err");
        return;
      }
      const endpoint = `https://formspree.io/f/${id}`;
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email })
      });
      setStatus(res.ok ? "ok" : "err");
    } catch {
      setStatus("err");
    }
  }

  return (
    <form action={onSubmit} className="flex w-full max-w-md items-center gap-2">
      <Input
        name="email"
        type="email"
        required
        placeholder="Enter your email"
        aria-label="Email"
      />
      <Button type="submit">Join Waitlist</Button>

      {status === "ok" && (
        <p className="ml-3 text-sm text-emerald-400">You’re on the list ✅</p>
      )}
      {status === "err" && (
        <p className="ml-3 text-sm text-red-400">Check settings / try again ❌</p>
      )}
    </form>
  );
}
