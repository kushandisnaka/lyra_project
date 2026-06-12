import { SectionHeader } from "./SectionHeader";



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
  return (
    <section className="px-4 sm:px-6 lg:px-4 xl:px-8 2xl:px-0 py-20 sm:py-24 2xl:py-32">
      <div className="mx-auto max-w-xl sm:max-w-3xl lg:max-w-5xl xl:max-w-6xl 2xl:max-w-[100rem]">
        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div className="py-8"> 
            <SectionHeader eyebrow="Ecosystem & Partners" title="Built on Trust, Powered by Partnerships" align="left" />
            <p className="mt-6 text-sm text-ink-soft max-w-lg">
              Lyra collaborates with leading wallets, exchanges, and dApps to provide seamless
              integration and real-world usability.
            </p>
          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6 xl:gap-8 w-full">
              {partners.map((p) => (
                <div
                  key={p.key}
                  className="w-full rounded-2xl border border-border bg-card min-h-[5rem] flex flex-col items-center justify-center px-4 py-4 shadow-sm"
                >
        <div className="text-2xl">
          {emojiFallback[p.key] || "•"}
        </div>

        <div className="text-sm text-ink-soft mt-1">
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
