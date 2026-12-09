"use client";

import { Award, CheckCircle2, GraduationCap, Shield, Trophy } from "lucide-react";
import { CREDENTIALS, EDUCATION } from "@/data/portfolio";
import { SUITS, useThemeStore } from "@/store/useThemeStore";

export function CredentialsSection() {
  const suitId = useThemeStore((s) => s.suitId);
  const suit = SUITS[suitId];

  const cards = [
    {
      issuer: CREDENTIALS[0].category,
      year: "2026",
      title: CREDENTIALS[0].title,
      desc: CREDENTIALS[0].detail,
      idLabel: "IBM_SKILLUP_FINALIST_2026",
      tags: CREDENTIALS[0].tags,
      icon: Trophy,
    },
    {
      issuer: EDUCATION[0].category,
      year: "2024–2028",
      title: `${EDUCATION[0].title} — ${EDUCATION[0].detail}`,
      desc: EDUCATION[1].detail,
      idLabel: "KEC_IT_CGPA_9.2",
      tags: [...EDUCATION[0].tags, ...EDUCATION[1].tags],
      icon: GraduationCap,
    },
    {
      issuer: CREDENTIALS[1].category,
      year: "VERIFIED",
      title: CREDENTIALS[1].title,
      desc: CREDENTIALS[1].detail,
      idLabel: "MS_AWS_MONGODB_IBM_CERTIFIED",
      tags: CREDENTIALS[1].tags,
      icon: Award,
    },
    {
      issuer: CREDENTIALS[2].category,
      year: "ACTIVE",
      title: CREDENTIALS[2].title,
      desc: CREDENTIALS[2].detail,
      idLabel: "IIC_BLACKOPS_SIH_LEAD",
      tags: CREDENTIALS[2].tags,
      icon: Shield,
    },
  ];

  return (
    <section
      id="credentials"
      className="relative py-28 px-6 md:px-12 overflow-hidden"
    >
      <div className="web-num right-[-2vw] top-8" aria-hidden="true">
        04
      </div>

      <div className="relative z-10 mx-auto max-w-6xl space-y-10">
        <div className="space-y-3">
          <div className="web-label">04 // CREDENTIALS &amp; EDUCATION</div>
          <h2 className="font-bold text-[clamp(2.2rem,5.5vw,4.5rem)] leading-[0.95] tracking-tight text-white">
            Verified <span className="text-spider">Clearance.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <article
                key={card.idLabel}
                className="web-panel card-shimmer rounded-sm p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div
                        className="h-10 w-10 rounded-sm flex items-center justify-center shrink-0"
                        style={{
                          backgroundColor: `${suit.primary}1F`,
                          border: `1px solid ${suit.primary}55`,
                          color: suit.primary,
                        }}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="font-mono-tech text-[10px] uppercase tracking-widest text-white/50">
                          {card.issuer}
                        </div>
                        <div
                          className="font-mono-tech text-[10px]"
                          style={{ color: suit.accent }}
                        >
                          {card.year}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-bold text-lg text-white">{card.title}</h3>
                    <p className="text-sm leading-relaxed text-white/65">
                      {card.desc}
                    </p>
                  </div>
                </div>

                <div className="space-y-3 pt-2 border-t border-white/[0.07]">
                  <div className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-wider text-emerald-400">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>VERIFIED CREDENTIAL ID: {card.idLabel}</span>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {card.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-sm bg-white/[0.04] border border-white/[0.08] px-2.5 py-0.5 font-mono-tech text-[10px] text-white/70"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
