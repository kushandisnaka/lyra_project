import orb from "@/assets/orb.jpg";
import { SectionHeader } from "./SectionHeader";
import { useInView } from "@/hooks/useInView";

export function WhatIsLyra() {
  const { ref, inView } = useInView(0.15);
  return (
    <section id="about" className="px-4 sm:px-6 lg:px-4 xl:px-8 2xl:px-0 py-20 sm:py-28 2xl:py-36">
      <div
        ref={ref}
        className="mx-auto max-w-xl sm:max-w-3xl lg:max-w-5xl xl:max-w-6xl 2xl:max-w-[100rem] grid md:grid-cols-2 gap-6 lg:gap-16 xl:gap-20 items-center"
      >
        {/* Orb image — slides in from left */}
        <div
          className={`relative rounded-3xl overflow-hidden bg-secondary aspect-square max-w-md mx-auto md:mx-0
                      transition-all duration-700 ease-out
                      ${inView ? "animate-slide-left" : "anim-hidden"}`}
        >
          {/* Animated glow border */}
          <div className="absolute inset-0 rounded-3xl ring-2 ring-primary/20 pointer-events-none z-10" />
          <div className="absolute -inset-2 rounded-3xl bg-gradient-to-br from-primary/20 via-accent/10 to-transparent blur-xl opacity-60 animate-glow-pulse pointer-events-none" />
          <img
            src={orb}
            alt="Lyra orb"
            className="w-full h-full object-cover relative z-[1] hover:scale-105 transition-transform duration-700"
            loading="lazy"
            width={768}
            height={768}
          />
        </div>

        {/* Text — slides in from right */}
        <div className={inView ? "animate-slide-right delay-200" : "anim-hidden"}>
          <SectionHeader eyebrow="About" title="What is Lyra?" align="left" />
          <p className="mt-6 text-base sm:text-lg 2xl:text-xl text-ink-soft leading-relaxed">
            Lyra is a utility-first digital token engineered for clarity and speed. It bridges
            everyday transactions with blockchain efficiency — no jargon, no friction.
          </p>
          <p className="mt-4 text-base sm:text-lg 2xl:text-xl text-ink-soft leading-relaxed">
            From peer-to-peer payments to loyalty rewards and secure access control, Lyra adapts to
            the way people actually use money today.
          </p>

          {/* Stat pills */}
          <div className="mt-8 flex flex-wrap gap-3">
            {[
              { label: "Token Standard", value: "ERC-20" },
              { label: "Audited", value: "✓ Certified" },
              { label: "Chain", value: "Ethereum" },
            ].map((s, i) => (
              <div
                key={s.label}
                style={{ animationDelay: `${300 + i * 100}ms` }}
                className={`rounded-xl border border-border bg-card px-4 py-2 shadow-card
                            ${inView ? "animate-scale-pop" : "anim-hidden"}`}
              >
                <div className="text-[10px] uppercase tracking-widest text-ink-soft">{s.label}</div>
                <div className="mt-0.5 text-sm font-semibold text-primary">{s.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
