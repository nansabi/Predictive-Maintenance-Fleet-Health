import { NextResponse } from "next/server";
import { PROFILE } from "@/data/portfolio";

interface ContactPayload {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const message = body.message?.trim() ?? "";

    if (!name || name.length < 2) {
      return NextResponse.json(
        { error: "Please enter your name (at least 2 characters)." },
        { status: 400 }
      );
    }

    if (!EMAIL_RE.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (!message || message.length < 10) {
      return NextResponse.json(
        { error: "Please enter a message (at least 10 characters)." },
        { status: 400 }
      );
    }

    // Optional Resend forwarding if configured
    const resendKey = process.env.RESEND_API_KEY;
    const resendTo = process.env.CONTACT_TO_EMAIL;
    if (resendKey && resendTo) {
      const upstream = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from:
            process.env.RESEND_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
          to: [resendTo],
          reply_to: email,
          subject: `[3D Devfolio] Transmission from ${name}`,
          text: `From: ${name} <${email}>\n\n${message}`,
        }),
      });

      if (!upstream.ok) {
        return NextResponse.json(
          { error: "Email delivery service failed." },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        provider: "resend",
        message: "Transmission delivered via Resend.",
      });
    }

    // Web3Forms forwarding (uses configured key or Abihail's existing Web3Forms key)
    const web3Key = process.env.WEB3FORMS_ACCESS_KEY || PROFILE.web3formsKey;
    if (web3Key && process.env.ENABLE_WEB3FORMS === "true") {
      const upstream = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: web3Key,
          name,
          email,
          replyto: email,
          subject: "3D Portfolio contact transmission",
          message,
        }),
      });

      const result = await upstream.json().catch(() => ({}));
      if (!upstream.ok || String(result.success).toLowerCase() !== "true") {
        return NextResponse.json(
          { error: "Web3Forms rejected the transmission." },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        provider: "web3forms",
        message: "Transmission received. Thanks for reaching out.",
      });
    }

    // Local / unconfigured fallback
    return NextResponse.json({
      ok: true,
      provider: "validated",
      message:
        "Transmission validated! Set ENABLE_WEB3FORMS=true or RESEND_API_KEY in .env.local for live delivery.",
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }
}
