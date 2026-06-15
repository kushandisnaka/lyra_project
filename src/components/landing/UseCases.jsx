import { Wallet, Gift, ShieldCheck, Users } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import { useInView } from "@/hooks/useInView";

const items = [
  { icon: Wallet,      title: "Fast Payments",   desc: "Send and receive instantly with minimal fees." },
  { icon: Gift,        title: "Staking Rewards",  desc: "Hold and stake Lyra to earn passive income." },
  { icon: ShieldCheck, title: "Access Control",   desc: "Unlock premium features, gated content, and member perks." },
  { icon: Users,       title: "Governance",       desc: "Have a say in Lyra's future with community voting." },
];

export function UseCases() {
  const { ref, inView } = useInView(0.1);
  return (
    <section id="features" className="px-4 sm:px-6 lg:px-4 xl:px-8 2xl:px-0 py-20 sm:py-24 2xl:py-32 bg-surface">
      <div className="mx-auto max-w-xl sm:max-w-3xl lg:max-w-5xl xl:max-w-6xl 2xl:max-w-[100rem]">
        <div className={inView ? "animate-fade-up" : "anim-hidden"}>
          <SectionHeader eyebrow="Use Cases" title="What Can You Do with Lyra?" />
        </div>

        <div ref={ref} className="mt-12 lg:mt-14 grid sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5 lg:gap-6 xl:gap-8">
          {items.map(({ icon: Icon, title, desc }, i) => (
            <div
              key={title}
              style={{ animationDelay: `${i * 120}ms` }}
              className={`group rounded-2xl bg-card border border-border p-6 shadow-card
                          cursor-default select-none
                          hover:-translate-y-2 hover:shadow-[0_8px_32px_oklch(0.55_0.12_245/0.18)]
                          hover:border-primary/40 transition-all duration-300
                          ${inView ? "animate-fade-up" : "anim-hidden"}`}
            >
              {/* Icon container with spin-in */}
              <div className="h-11 w-11 2xl:h-14 2xl:w-14 rounded-xl bg-primary/10 text-primary grid place-items-center
                              group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                <Icon className="h-5 w-5 2xl:h-6 2xl:w-6 group-hover:rotate-6 transition-transform duration-300" />
              </div>
              <h3 className="mt-5 font-display font-semibold text-lg 2xl:text-xl text-ink">{title}</h3>
              <p className="mt-2 text-sm 2xl:text-base text-ink-soft leading-relaxed">{desc}</p>

              {/* Bottom accent line */}
              <div className="mt-4 h-px w-0 bg-gradient-to-r from-primary to-accent group-hover:w-full transition-all duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
