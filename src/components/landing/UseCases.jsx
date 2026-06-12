import { Wallet, Gift, ShieldCheck, Users } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const items = [
  { icon: Wallet, title: "Fast Payments", desc: "Send and receive instantly with minimal fees." },
  { icon: Gift, title: "Staking Rewards", desc: "Hold and stake Lyra to earn passive income." },
  {
    icon: ShieldCheck,
    title: "Access Control",
    desc: "Unlock premium features, gated content, and member perks.",
  },
  { icon: Users, title: "Governance", desc: "Have a say in Lyra's future with community voting." },
];

export function UseCases() {
  return (
    <section id="features" className="px-4 sm:px-6 lg:px-4 xl:px-8 2xl:px-0 py-20 sm:py-24 2xl:py-32 bg-surface">
      <div className="mx-auto max-w-xl sm:max-w-3xl lg:max-w-5xl xl:max-w-6xl 2xl:max-w-[100rem]">
        <SectionHeader eyebrow="Use Cases" title="What Can You Do with Lyra?" />
        <div className="mt-12 lg:mt-14 grid sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5 lg:gap-6 xl:gap-8">
          {items.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-2xl bg-card border border-border p-6 shadow-card hover:-translate-y-1 transition"
            >
              <div className="h-11 w-11 2xl:h-14 2xl:w-14 rounded-xl bg-primary/10 text-primary grid place-items-center">
                <Icon className="h-5 w-5 2xl:h-6 2xl:w-6" />
              </div>
              <h3 className="mt-5 font-display font-semibold text-lg 2xl:text-xl text-ink">{title}</h3>
              <p className="mt-2 text-sm 2xl:text-base text-ink-soft leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
