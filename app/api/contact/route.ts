import { NextResponse } from "next/server";
import { Resend } from "resend";

export const runtime = "nodejs"; // ✅ ensure Node runtime for Resend

const resend = new Resend(process.env.RESEND_API_KEY);

/** ---------- Types ---------- */
type ContactBody = {
  name: string;
  fromEmail: string;
  message: string;
  website?: string; // ✅ honeypot
};

/** ---------- Anti-spam (light) ---------- */
// Simple in-memory rate limit: 3 requests / 60s per IP
const hits = new Map<string, number[]>();

function isRateLimited(key: string, limit = 3, windowMs = 60_000) {
  const now = Date.now();
  const arr = hits.get(key)?.filter((t) => now - t < windowMs) ?? [];
  arr.push(now);
  hits.set(key, arr);
  return arr.length > limit;
}

/** ---------- Helpers ---------- */
function getClientIp(req: Request) {
  const xf = req.headers.get("x-forwarded-for");
  if (xf) return xf.split(",")[0].trim();
  return "unknown";
}

function isValidEmail(email: string) {
  // Simple, practical regex for contact forms
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(email);
}

function clamp(str: string, max: number) {
  return str.length > max ? str.slice(0, max) : str;
}

function escapeHtml(input: string) {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function toTextBlock(label: string, value: string) {
  return `${label}: ${value}\n`;
}

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);

    // ✅ rate limit
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { ok: false, error: "Too many requests. Try again in a minute." },
        { status: 429 },
      );
    }

    const body = (await req.json()) as Partial<ContactBody>;

    const rawName = (body.name ?? "").trim();
    const rawEmail = (body.fromEmail ?? "").trim();
    const rawMessage = (body.message ?? "").trim();
    const honeypot = (body.website ?? "").trim(); // ✅ honeypot

    // ✅ honeypot: silent success (don’t tell bots)
    if (honeypot.length > 0) {
      return NextResponse.json({ ok: true });
    }

    // ✅ required fields
    if (!rawName || !rawEmail || !rawMessage) {
      return NextResponse.json(
        { ok: false, error: "Missing required fields." },
        { status: 400 },
      );
    }

    // ✅ validation
    if (!isValidEmail(rawEmail)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 },
      );
    }

    // ✅ length caps (prevents abuse)
    const name = clamp(rawName, 80);
    const fromEmail = clamp(rawEmail, 120);
    const message = clamp(rawMessage, 2500);

    const to = process.env.CONTACT_TO_EMAIL;
    const from = process.env.CONTACT_FROM_EMAIL;

    if (!to || !from) {
      return NextResponse.json(
        { ok: false, error: "Server email config missing." },
        { status: 500 },
      );
    }

    const subject = `Portfolio Contact — ${name}`;

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(fromEmail);
    const safeMessage = escapeHtml(message).replaceAll("\n", "<br/>");
    const timestamp = new Date().toISOString();

    const html = `
      <div style="font-family:ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,Arial; line-height:1.6; color:#0f172a;">
        <h2 style="margin:0 0 12px;">New portfolio message</h2>

        <div style="padding:14px 16px; border:1px solid #e2e8f0; border-radius:12px; background:#ffffff;">
          <p style="margin:0 0 10px;"><strong>Name:</strong> ${safeName}</p>
          <p style="margin:0 0 10px;"><strong>Email:</strong> ${safeEmail}</p>
          <p style="margin:0;"><strong>Message:</strong><br/>${safeMessage}</p>
        </div>

        <p style="margin:12px 0 0; color:#64748b; font-size:12px;">
          Sent from your portfolio contact form • ${timestamp} • IP: ${escapeHtml(ip)}
        </p>
      </div>
    `;

    const text =
      toTextBlock("Name", name) +
      toTextBlock("Email", fromEmail) +
      `\nMessage:\n${message}\n\n` +
      `Sent: ${timestamp}\nIP: ${ip}\n`;

    await resend.emails.send({
      from,
      to,
      replyTo: fromEmail, // ✅ reply goes to the user
      subject,
      text, // ✅ fallback
      html, // ✅ nicer email
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Failed to send email." },
      { status: 500 },
    );
  }
}
