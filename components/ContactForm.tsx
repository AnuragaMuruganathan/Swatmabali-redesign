"use client";

import { useState } from "react";
import { seekingOptions } from "@/content/site";
import { ArrowRight, Check, Leaf, Mail, MessageSquare, Phone, User } from "./icons";

type Errors = Partial<Record<"name" | "phone" | "email" | "seeking" | "message" | "consent", string>>;

const field =
  "block w-full rounded-xl border border-sage-200 bg-white py-3 pl-12 pr-4 text-[0.98rem] text-ink placeholder:text-muted/75 transition-[border-color,box-shadow] hover:border-sage-300 focus:border-sage-800 focus:outline-none focus:ring-2 focus:ring-sage-800/15 aria-[invalid=true]:border-rose-700";
const label = "mb-1.5 block text-[0.9rem] text-ink";
const icon = "pointer-events-none absolute left-4 text-ink-soft";

export default function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");

  function validate(fd: FormData): Errors {
    const e: Errors = {};
    if (!String(fd.get("name") ?? "").trim()) e.name = "Please enter your name.";
    if (!/^[+\d][\d\s()-]{6,}$/.test(String(fd.get("phone") ?? "").trim())) e.phone = "Please enter a valid phone number, including country code.";
    if (!/^\S+@\S+\.\S+$/.test(String(fd.get("email") ?? ""))) e.email = "Please enter a valid email address.";
    if (!fd.get("seeking")) e.seeking = "Please choose what you are seeking.";
    if (!String(fd.get("message") ?? "").trim()) e.message = "Please write a short message.";
    if (!fd.get("consent")) e.consent = "Please confirm we may contact you about your inquiry.";
    return e;
  }

  async function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const fd = new FormData(form);
    const e = validate(fd);
    setErrors(e);
    if (Object.keys(e).length) {
      form.querySelector<HTMLElement>(`[name="${Object.keys(e)[0]}"]`)?.focus();
      return;
    }
    fd.delete("consent");
    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "contact", ...Object.fromEntries(fd) }),
      });
      if (!res.ok) throw new Error();
      setState("done");
      form.reset();
    } catch {
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <div className="mt-8 rounded-2xl border border-sage-200 bg-white p-8 text-center" role="status">
        <span className="mx-auto grid size-12 place-items-center rounded-full bg-sage-100 text-sage-800">
          <Check width={22} height={22} />
        </span>
        <p className="mt-4 text-[1.6rem] text-sage-900" style={{ fontFamily: "var(--font-serif)" }}>Thank you.</p>
        <p className="mt-2 text-ink-soft">We have received your message and will be in touch soon.</p>
      </div>
    );
  }

  const err = (k: keyof Errors) =>
    errors[k] ? (
      <p id={`${k}-error`} className="mt-1.5 text-[0.85rem] font-medium text-[#6b2238]">
        {errors[k]}
      </p>
    ) : null;
  const a11y = (k: keyof Errors) => ({
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `${k}-error` : undefined,
  });

  return (
    <form onSubmit={onSubmit} noValidate className="mt-6 grid gap-x-5 gap-y-4 sm:grid-cols-2" style={{ fontFamily: "var(--font-ui)" }}>
      <div className="sm:col-span-2">
        <label htmlFor="cf-name" className={label}>Name *</label>
        <div className="relative flex items-center">
          <User width={18} height={18} className={icon} />
          <input id="cf-name" name="name" autoComplete="name" placeholder="Your name" className={field} {...a11y("name")} />
        </div>
        {err("name")}
      </div>
      <div>
        <label htmlFor="cf-phone" className={label}>Contact No. *</label>
        <div className="relative flex items-center">
          <Phone width={17} height={17} className={icon} />
          <input id="cf-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+62 812 3456 7890" className={field} {...a11y("phone")} />
        </div>
        {err("phone")}
      </div>
      <div>
        <label htmlFor="cf-email" className={label}>Email *</label>
        <div className="relative flex items-center">
          <Mail width={18} height={18} className={icon} />
          <input id="cf-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" className={field} {...a11y("email")} />
        </div>
        {err("email")}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="cf-seeking" className={label}>What are you seeking? *</label>
        <div className="relative flex items-center">
          <Leaf width={18} height={18} className={icon} />
          <select id="cf-seeking" name="seeking" defaultValue="" className={`${field} select-chevron invalid:text-muted/75`} required {...a11y("seeking")}>
            <option value="" disabled>Select an option</option>
            {seekingOptions.map((o) => (
              <option key={o} value={o} className="text-ink">{o}</option>
            ))}
          </select>
        </div>
        {err("seeking")}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="cf-message" className={label}>Message *</label>
        <div className="relative">
          <MessageSquare width={18} height={18} className={`${icon} top-4`} />
          <textarea id="cf-message" name="message" rows={3} placeholder="Write your message here..." className={`${field} resize-y`} {...a11y("message")} />
        </div>
        {err("message")}
      </div>
      <div className="mt-1 flex flex-col gap-5 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <label className="flex cursor-pointer items-center gap-3 text-[0.85rem] text-ink-soft">
            <span className="relative grid size-6 shrink-0 place-items-center">
              <input
                type="checkbox"
                name="consent"
                className="peer size-6 cursor-pointer appearance-none rounded-md border border-sage-300 bg-white transition-colors checked:border-sage-800 checked:bg-sage-800 aria-[invalid=true]:border-rose-700"
                {...a11y("consent")}
              />
              <Check width={15} height={15} strokeWidth={2.4} className="pointer-events-none absolute text-white opacity-0 peer-checked:opacity-100" />
            </span>
            I agree to be contacted about my inquiry.
          </label>
          {err("consent")}
        </div>
        <button
          type="submit"
          disabled={state === "sending"}
          className="btn btn-primary group min-h-12 shrink-0 px-8 text-[1.02rem] !font-normal disabled:opacity-70"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          {state === "sending" ? "Sending…" : "Send Message"}
          <ArrowRight width={18} height={18} className="transition-transform duration-300 group-hover:translate-x-1" />
        </button>
      </div>
      <p className="text-[0.85rem] text-[#6b2238] sm:col-span-2 empty:hidden" aria-live="polite">
        {state === "error" ? "Sorry, something went wrong. Please try again or message us on WhatsApp." : ""}
      </p>
    </form>
  );
}
