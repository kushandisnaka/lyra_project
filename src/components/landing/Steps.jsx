import { SectionHeader } from "./SectionHeader";
import { useInView } from "@/hooks/useInView";

const steps = [
  { n: "01", title: "Connect Your Wallet", desc: "Securely link your preferred Web3 wallet like MetaMask, Ledger, or Trust Wallet in one tap." },
  { n: "02", title: "Acquire Lyra Tokens", desc: "Purchase Lyra via partner exchanges or swap easily using supported decentralized protocols." },
  { n: "03", title: "Explore the Ecosystem", desc: "Start staking, unlocking exclusive features, or transacting with near-zero gas fees." },
];

export function Steps() {
  const { ref, inView } = useInView(0.15);

  return (
    <section ref={ref} className="px-4 sm:px-6 lg:px-8 2xl:px-0 py-20 sm:py-24 2xl:py-32 bg-surface">
      <div className="mx-auto max-w-xl sm:max-w-3xl lg:max-w-5xl xl:max-w-6xl 2xl:max-w-[100rem]">
        <div className={`flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10 xl:mb-14 transition-all duration-700 ${inView ? "animate-fade-up" : "anim-hidden"}`}>
          <SectionHeader eyebrow="How to Get Lyra" title="Own Lyra in 3 Easy Steps" align="left" />
          <a
            href="#join"
            className="inline-flex items-center rounded-full bg-ink text-white px-6 py-3 text-sm 2xl:text-base font-semibold hover:bg-primary hover:scale-105 active:scale-95 transition-all duration-300 w-fit shadow-md hover:shadow-lg"
          >
            Get Lyra Now
          </a>
        </div>
        <div className="mt-10 xl:mt-14 grid md:grid-cols-2 xl:grid-cols-3 gap-5 lg:gap-6 xl:gap-8">
          {steps.map((s, idx) => (
            <div
              key={s.n}
              style={{ animationDelay: `${idx * 150}ms` }}
              className={`group rounded-2xl bg-card border border-border p-7 2xl:p-10 shadow-card hover:-translate-y-2 hover:border-primary/45 transition-all duration-500 hover:shadow-[0_20px_40px_rgba(0,0,0,0.04)] ${inView ? "animate-scale-pop" : "anim-hidden"}`}
            >
              <div className="font-display font-bold text-3xl 2xl:text-4xl text-primary transition-all duration-300 group-hover:scale-110 group-hover:translate-x-1 origin-left">
                {s.n}
              </div>
              <h3 className="mt-3 font-display font-semibold text-lg 2xl:text-xl text-ink group-hover:text-primary transition-colors duration-300">
                {s.title}
              </h3>
              <p className="mt-2 text-sm 2xl:text-base text-ink-soft leading-relaxed">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
