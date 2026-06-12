import { SectionHeader } from "./SectionHeader";

const slices = [
  { label: "Ecosystem Development", value: 25, color: "oklch(0.42 0.08 255)" },
  { label: "Team & Advisors", value: 20, color: "oklch(0.55 0.12 245)" },
  { label: "Community Rewards", value: 40, color: "oklch(0.35 0.07 260)" },
  { label: "Partnerships", value: 10, color: "oklch(0.65 0.08 240)" },
  { label: "Reserve", value: 5, color: "oklch(0.75 0.04 250)" },
];

function Donut() {
  const radius = 70;
  const stroke = 28;
  const c = 2 * Math.PI * radius;
  let offset = 0;
  return (
    <svg viewBox="0 0 200 200" className="w-64 h-64 sm:w-72 sm:h-72 2xl:w-96 2xl:h-96 -rotate-90">
      <circle
        cx="100"
        cy="100"
        r={radius}
        fill="none"
        stroke="oklch(0.92 0.01 250)"
        strokeWidth={stroke}
      />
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
          />
        );
        offset += len;
        return el;
      })}
    </svg>
  );
}

export function Tokenomics() {
  return (
    <section id="tokenomics" className="px-4 sm:px-6 lg:px-4 xl:px-8 2xl:px-0 py-20 sm:py-28 2xl:py-36">
      <div className="mx-auto max-w-xl sm:max-w-3xl lg:max-w-5xl xl:max-w-6xl 2xl:max-w-[100rem]">
        <SectionHeader eyebrow="Tokenomics" title="Lyra by the Numbers" />
        <div className="mt-12 lg:mt-14 grid md:grid-cols-2 gap-12 lg:gap-16 2xl:gap-20 items-center">
          <div className="relative grid place-items-center">
            <Donut />
            <div className="absolute text-center">
              <div className="text-xs 2xl:text-sm text-ink-soft uppercase tracking-widest">Total Supply</div>
              <div className="font-display font-bold text-xl 2xl:text-3xl text-ink mt-1">1,000,000,000</div>
            </div>
          </div>
          <ul className="space-y-4">
            {slices.map((s) => (
              <li
                key={s.label}
                className="flex items-center justify-between gap-4 border-b border-border pb-3 2xl:py-4"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="h-3 w-3 2xl:h-4 2xl:w-4 rounded-full shrink-0" style={{ background: s.color }} />
                  <span className="text-sm 2xl:text-base text-ink truncate">{s.label}</span>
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
