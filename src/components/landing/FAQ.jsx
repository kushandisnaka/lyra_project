import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const faqs = [
  {
    q: "How safe is Lyra?",
    a: "Lyra is built on audited smart contracts with industry-standard security practices and ongoing third-party reviews.",
  },
  {
    q: "Where can I buy Lyra?",
    a: "Lyra is available on major exchanges and through our official partner platforms — links are shared in the community channels.",
  },
  {
    q: "Can I stake Lyra?",
    a: "Yes. Staking will be available shortly after launch, with flexible terms and competitive rewards.",
  },
  {
    q: "How do I get started?",
    a: "Create a compatible wallet, acquire Lyra, and start using it across the ecosystem — it takes only a few minutes.",
  },
  {
    q: "Can I transfer Lyra across wallets?",
    a: "Absolutely. Lyra works with any wallet that supports the standard, giving you full control over your tokens.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="px-4 sm:px-6 lg:px-4 xl:px-8 2xl:px-0 py-20 sm:py-28 2xl:py-36">
      <div className="mx-auto max-w-xl sm:max-w-2xl lg:max-w-3xl xl:max-w-4xl 2xl:max-w-[100rem]">
        <SectionHeader eyebrow="FAQ" title="Frequently Asked Questions" />
        <div className="mt-10 2xl:mt-14 space-y-3 2xl:space-y-4">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="rounded-2xl border border-border bg-card overflow-hidden">
                <button
                  className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 2xl:px-8 py-5 2xl:py-6 text-left"
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  <span className="font-medium 2xl:text-lg text-ink min-w-0">{f.q}</span>
                  {isOpen ? (
                    <Minus className="h-4 w-4 2xl:h-5 2xl:w-5 text-ink-soft shrink-0" />
                  ) : (
                    <Plus className="h-4 w-4 2xl:h-5 2xl:w-5 text-ink-soft shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-6 2xl:px-8 pb-5 2xl:pb-6 text-sm 2xl:text-base text-ink-soft leading-relaxed">
                    {f.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
