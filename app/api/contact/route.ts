import { NextResponse } from "next/server";

/**
 * Contact + newsletter submissions.
 * If RESEND_API_KEY is set, the enquiry is emailed to CONTACT_TO (default sales@swatma.com)
 * via the Resend HTTP API. Without it, the submission is logged so the form still works in dev.
 */
const clean = (v: unknown, max = 2000) => String(v ?? "").slice(0, max).trim();
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const type = body.type === "newsletter" ? "newsletter" : "contact";
  const email = clean(body.email, 200);
  if (!/^\S+@\S+\.\S+$/.test(email)) return NextResponse.json({ ok: false, error: "email" }, { status: 422 });

  const data =
    type === "newsletter"
      ? { Email: email }
      : {
          Name: clean(body.name, 200),
          Phone: clean(body.phone, 50),
          Email: email,
          Seeking: clean(body.seeking, 50),
          Message: clean(body.message),
        };
  if (type === "contact" && (!data.Name || !("Message" in data) || !data.Message)) {
    return NextResponse.json({ ok: false }, { status: 422 });
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.info(`[swatma] ${type} submission`, data);
    return NextResponse.json({ ok: true, delivered: false });
  }

  const html = Object.entries(data)
    .map(([k, v]) => `<p><strong>${k}:</strong> ${esc(String(v)).replace(/\n/g, "<br>")}</p>`)
    .join("");
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM ?? "Swatma Website <onboarding@resend.dev>",
      to: [process.env.CONTACT_TO ?? "sales@swatma.com"],
      reply_to: email,
      subject: type === "newsletter" ? "New newsletter sign-up" : `New enquiry from ${data.Name} — ${"Seeking" in data ? data.Seeking : ""}`,
      html,
    }),
  });
  return NextResponse.json({ ok: res.ok }, { status: res.ok ? 200 : 502 });
}
