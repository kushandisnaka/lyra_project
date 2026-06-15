import { useState } from "react";
import { Plus } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import { useInView } from "@/hooks/useInView";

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
  const { ref, inView } = useInView(0.15);

  return (
    <section id="faq" className="px-4 sm:px-6 lg:px-4 xl:px-8 2xl:px-0 py-20 sm:py-28 2xl:py-36">
      <div ref={ref} className="mx-auto max-w-xl sm:max-w-2xl lg:max-w-3xl xl:max-w-4xl 2xl:max-w-[100rem]">
        <div className={inView ? "animate-fade-up" : "anim-hidden"}>
          <SectionHeader eyebrow="FAQ" title="Frequently Asked Questions" />
        </div>
        <div className="mt-10 2xl:mt-14 space-y-3 2xl:space-y-4">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={f.q}
                style={{ animationDelay: `${i * 100}ms` }}
                className={`rounded-2xl border bg-card overflow-hidden transition-all duration-300 ${
                  isOpen ? "border-primary/50 shadow-md shadow-primary/5" : "border-border"
                } ${inView ? "animate-fade-up" : "anim-hidden"}`}
              >
                <button
                  className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 2xl:px-8 py-5 2xl:py-6 text-left cursor-pointer group"
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  <span className="font-medium 2xl:text-lg text-ink min-w-0 transition-colors duration-200 group-hover:text-primary">
                    {f.q}
                  </span>
                  <div
                    className={`p-1 rounded-full bg-secondary/50 text-ink-soft shrink-0 transition-all duration-300 ${
                      isOpen ? "rotate-45 bg-primary/10 text-primary" : "group-hover:bg-primary/5"
                    }`}
                  >
                    <Plus className="h-4 w-4 2xl:h-5 2xl:w-5" />
                  </div>
                </button>
                
                {/* Accordion dropdown body with smooth heights and transitions */}
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 sm:px-6 2xl:px-8 pb-5 2xl:pb-6 text-sm 2xl:text-base text-ink-soft leading-relaxed animate-accordion">
                      {f.a}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
