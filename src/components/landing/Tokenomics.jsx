import { useEffect, useRef, useState } from "react";
import { SectionHeader } from "./SectionHeader";
import { useInView } from "@/hooks/useInView";

const slices = [
  { label: "Ecosystem Development", value: 25, color: "oklch(0.42 0.08 255)" },
  { label: "Team & Advisors",        value: 20, color: "oklch(0.55 0.12 245)" },
  { label: "Community Rewards",      value: 40, color: "oklch(0.35 0.07 260)" },
  { label: "Partnerships",           value: 10, color: "oklch(0.65 0.08 240)" },
  { label: "Reserve",                value:  5, color: "oklch(0.75 0.04 250)" },
];

/** Animated counter from 0 → end */
function Counter({ end, active }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    let frame;
    const start = performance.now();
    const duration = 1400;
    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setCount(Math.round(eased * end));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, end]);
  return <>{count.toLocaleString()}</>;
}

function Donut({ active }) {
  const radius = 70;
  const stroke = 28;
  const c = 2 * Math.PI * radius;
  let offset = 0;

  return (
    <svg viewBox="0 0 200 200" className="w-64 h-64 sm:w-72 sm:h-72 2xl:w-96 2xl:h-96 -rotate-90">
      {/* Background track */}
      <circle cx="100" cy="100" r={radius} fill="none" stroke="oklch(0.92 0.01 250)" strokeWidth={stroke} />
      {slices.map((s) => {
        const len = (s.value / 100) * c;
        const el = (
          <circle
            key={s.label}
            cx="100"
            cy="100"
            r={radius}
            fill="none"
            stroke={s.color}
            strokeWidth={stroke}
            strokeDasharray={`${len} ${c - len}`}
            strokeDashoffset={-offset}
            style={{
              strokeDasharray: active ? `${len} ${c - len}` : `0 ${c}`,
              transition: active
                ? `stroke-dasharray 1.1s cubic-bezier(0.4,0,0.2,1) ${offset / c * 0.8}s`
                : "none",
            }}
          />
        );
        offset += len;
        return el;
      })}
    </svg>
  );
}

export function Tokenomics() {
  const { ref, inView } = useInView(0.2);

  return (
    <section id="tokenomics" className="px-4 sm:px-6 lg:px-4 xl:px-8 2xl:px-0 py-20 sm:py-28 2xl:py-36">
      <div ref={ref} className="mx-auto max-w-xl sm:max-w-3xl lg:max-w-5xl xl:max-w-6xl 2xl:max-w-[100rem]">
        <div className={inView ? "animate-fade-up" : "anim-hidden"}>
          <SectionHeader eyebrow="Tokenomics" title="Lyra by the Numbers" />
        </div>

        <div className="mt-12 lg:mt-14 grid md:grid-cols-2 gap-12 lg:gap-16 2xl:gap-20 items-center">
          {/* Animated donut */}
          <div className={`relative grid place-items-center ${inView ? "animate-scale-pop delay-200" : "anim-hidden"}`}>
            <Donut active={inView} />
            <div className="absolute text-center pointer-events-none">
              <div className="text-xs 2xl:text-sm text-ink-soft uppercase tracking-widest">Total Supply</div>
              <div className="font-display font-bold text-xl 2xl:text-3xl text-ink mt-1">
                {inView ? <Counter end={1000000000} active={inView} /> : "0"}
              </div>
            </div>
          </div>

          {/* Legend list — staggered */}
          <ul className="space-y-4">
            {slices.map((s, i) => (
              <li
                key={s.label}
                style={{ animationDelay: `${200 + i * 100}ms` }}
                className={`flex items-center justify-between gap-4 border-b border-border pb-3 2xl:py-4
                            group cursor-default
                            ${inView ? "animate-slide-right" : "anim-hidden"}`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className="h-3 w-3 2xl:h-4 2xl:w-4 rounded-full shrink-0 transition-transform duration-200 group-hover:scale-150"
                    style={{ background: s.color }}
                  />
                  <span className="text-sm 2xl:text-base text-ink truncate group-hover:text-primary transition-colors">{s.label}</span>
                </div>
                <span className="text-sm 2xl:text-base font-semibold text-ink shrink-0">{s.value}%</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
