import { SectionHeader } from "./SectionHeader";
import { useInView } from "@/hooks/useInView";

const emojiFallback = {
  metamask: "🦊",
  ledger: "🔒",
  sushi: "🍣",
  uniswap: "🦄",
  kraken: "🐙",
  coinbase: "💼",
  "trust-wallet": "🛡️",
  binance: "💱",
  polygon: "🔷",
};

const partners = [
  { name: "MetaMask", key: "metamask" },
  { name: "Ledger", key: "ledger" },
  { name: "Sushi", key: "sushi" },
  { name: "Uniswap", key: "uniswap" },
  { name: "Kraken", key: "kraken" },
  { name: "Coinbase", key: "coinbase" },
  { name: "Trust Wallet", key: "trust-wallet" },
  { name: "Binance", key: "binance" },
  { name: "Polygon", key: "polygon" },
];

export function Partners() {
  const { ref, inView } = useInView(0.15);

  return (
    <section ref={ref} className="px-4 sm:px-6 lg:px-4 xl:px-8 2xl:px-0 py-20 sm:py-24 2xl:py-32">
      <div className="mx-auto max-w-xl sm:max-w-3xl lg:max-w-5xl xl:max-w-6xl 2xl:max-w-[100rem]">
        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div className={`py-8 transition-all duration-700 ${inView ? "animate-fade-up" : "anim-hidden"}`}>
            <SectionHeader eyebrow="Ecosystem & Partners" title="Built on Trust, Powered by Partnerships" align="left" />
            <p className="mt-6 text-sm sm:text-base text-ink-soft max-w-lg leading-relaxed">
              Lyra collaborates with leading wallets, exchanges, and dApps to provide seamless
              integration and real-world usability.
            </p>
          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6 w-full">
              {partners.map((p, idx) => (
                <div
                  key={p.key}
                  style={{ animationDelay: `${idx * 80}ms` }}
                  className={`group w-full rounded-2xl border border-border bg-card min-h-[5.5rem] flex flex-col items-center justify-center px-4 py-4 shadow-sm hover:shadow-[0_12px_24px_rgba(0,0,0,0.03)] hover:-translate-y-1.5 hover:border-primary/45 transition-all duration-300 cursor-pointer ${
                    inView ? "animate-scale-pop" : "anim-hidden"
                  }`}
                >
                  <div className="text-2xl transition-transform duration-300 group-hover:scale-125 group-hover:rotate-6">
                    {emojiFallback[p.key] || "•"}
                  </div>

                  <div className="text-xs sm:text-sm text-ink-soft mt-2 font-medium transition-colors duration-300 group-hover:text-primary">
                    {p.name}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
