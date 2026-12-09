"use client";

import { FormEvent, useState } from "react";
import { ArrowUp, Check, Copy, Send } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { SUITS, useThemeStore } from "@/store/useThemeStore";

export function ContactSection() {
  const suitId = useThemeStore((s) => s.suitId);
  const suit = SUITS[suitId];

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );
  const [feedback, setFeedback] = useState("");
  const [copied, setCopied] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Signal transmission failed.");
        return;
      }
      setStatus("sent");
      setFeedback(
        data.message || "Transmission received. I will respond shortly."
      );
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback("Network error while transmitting signal.");
    }
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  }

  return (
    <>
      <section
        id="contact"
        className="relative py-32 px-6 md:px-12 overflow-hidden"
      >
        <div className="web-num right-[-2vw] top-8" aria-hidden="true">
          06
        </div>

        <div className="relative z-10 mx-auto max-w-3xl space-y-10">
          {/* Centered Header framing the rising 3D Signal Beam */}
          <div className="text-center space-y-3">
            <div className="web-label mx-auto">06 // SIGNAL BEACON</div>
            <h2 className="font-bold text-[clamp(2.4rem,6.5vw,5rem)] leading-[0.9] tracking-tight text-white">
              Transmit <span className="text-spider">Signal.</span>
            </h2>
            <p className="text-sm md:text-base text-white/65 max-w-xl mx-auto">
              Got an AI idea to prototype, an ML pipeline to deploy, or an
              internship/freelance mission? Send a direct transmission below.
            </p>
          </div>

          {/* Form Card */}
          <form
            onSubmit={handleSubmit}
            className="web-panel rounded-sm p-7 md:p-11 space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label
                  htmlFor="contact-name"
                  className="block font-mono-tech text-[10px] uppercase tracking-widest text-white/55"
                >
                  YOUR NAME // ALIAS
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name or organization"
                  className="web-input"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="contact-email"
                  className="block font-mono-tech text-[10px] uppercase tracking-widest text-white/55"
                >
                  FREQUENCY // EMAIL ADDRESS
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.ai"
                  className="web-input"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="contact-message"
                className="block font-mono-tech text-[10px] uppercase tracking-widest text-white/55"
              >
                MISSION BRIEF // PROJECT DETAILS
              </label>
              <textarea
                id="contact-message"
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the ML system, agentic workflow, or opportunity..."
                className="web-input resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="btn-slanted w-full py-4 font-mono-tech text-xs font-bold uppercase tracking-widest text-white inline-flex items-center justify-center gap-2 transition hover:brightness-110 disabled:opacity-60"
              style={{
                backgroundColor: suit.primary,
                boxShadow: `0 0 28px ${suit.glow}66`,
              }}
            >
              <span>
                {status === "sending" ? "TRANSMITTING..." : "TRANSMIT SIGNAL"}
              </span>
              <Send className="h-3.5 w-3.5" />
            </button>

            {feedback && (
              <p
                role="status"
                className="text-center font-mono-tech text-xs"
                style={{
                  color: status === "error" ? "#fb7185" : "#34d399",
                }}
              >
                {feedback}
              </p>
            )}

            {/* Direct Dispatch Row */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-5 font-mono-tech text-xs">
              <div className="flex items-center gap-2 text-white/75">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span className="text-white/45">DIRECT DISPATCH:</span>
                <span>{PROFILE.email}</span>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 transition hover:text-white"
                style={{ color: suit.primary }}
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Click to Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Footer matching #06060c */}
      <footer className="relative z-10 bg-[#06060c] border-t border-white/[0.08] px-6 md:px-12 py-8">
        <div className="mx-auto max-w-6xl flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 font-bold text-sm tracking-wider text-white">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: suit.primary }}
              />
              <span>ABIHAIL NANS KUIPER</span>
            </div>
            <p className="font-mono-tech text-[10px] uppercase tracking-widest text-white/40">
              ML &amp; AGENTIC AI ENGINEER · PYTHON · LANGGRAPH · NEXT.JS · R3F
            </p>
          </div>

          <div className="flex items-center gap-5 font-mono-tech text-xs text-white/60">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="hover:text-white transition"
            >
              Transmission
            </a>
          </div>

          <a
            href="#hero"
            className="inline-flex items-center gap-1.5 rounded-sm border border-white/10 bg-white/[0.03] px-3.5 py-2 font-mono-tech text-[10px] uppercase tracking-widest text-white/75 transition hover:text-white hover:border-white/30"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="h-3 w-3" style={{ color: suit.primary }} />
          </a>
        </div>
      </footer>
    </>
  );
}
