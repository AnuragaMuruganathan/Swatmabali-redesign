"use client";

import { useState } from "react";
import { ArrowRight } from "./icons";

export default function Newsletter() {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = new FormData(e.currentTarget).get("email");
    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "newsletter", email }),
      });
      setState(res.ok ? "done" : "error");
    } catch {
      setState("error");
    }
  }

  if (state === "done") {
    return <p className="mt-5 rounded-full bg-white/15 px-5 py-3 text-[0.95rem]" role="status">Thank you — you’re in our circle.</p>;
  }

  return (
    <form onSubmit={onSubmit} className="mt-5 w-full max-w-sm">
      <label htmlFor="newsletter-email" className="sr-only">Email address</label>
      <div className="flex h-14 items-center rounded-full bg-[#eef0ea] p-0 pl-1 ring-1 ring-white/50 focus-within:ring-2 focus-within:ring-white">
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="Email Address"
          className="min-w-0 flex-1 bg-transparent px-5 text-[1.02rem] text-ink placeholder:text-ink-soft focus:outline-none"
        />
        <button
          type="submit"
          disabled={state === "sending"}
          aria-label="Subscribe"
          className="grid h-14 w-[5.25rem] shrink-0 place-items-center rounded-full bg-[#2c5547] text-white ring-1 ring-white/60 transition-colors hover:bg-sage-950 disabled:opacity-60"
        >
          <ArrowRight width={20} height={20} />
        </button>
      </div>
      {state === "error" && (
        <p className="mt-2 text-[0.85rem] text-white" role="alert">Something went wrong. Please try again.</p>
      )}
    </form>
  );
}
