import { SectionHeader } from "./SectionHeader";

const steps = [
  { n: "01", title: "Connect Your Wallet", desc: "Connect your wallet (MetaMask, TrustWallet)." },
  { n: "02", title: "Connect Your Wallet", desc: "Connect your wallet (MetaMask, TrustWallet)." },
  { n: "03", title: "Connect Your Wallet", desc: "Connect your wallet (MetaMask, TrustWallet)." },
];

export function Steps() {
  return (
    <section className="px-4 sm:px-6 lg:px-8 2xl:px-0 py-20 sm:py-24 2xl:py-32 bg-surface">
      <div className="mx-auto max-w-xl sm:max-w-3xl lg:max-w-5xl xl:max-w-6xl 2xl:max-w-[100rem]">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10 xl:mb-14">
          <SectionHeader eyebrow="How to Get Lyra" title="Own Lyra in 3 Easy Steps" align="left" />
          <a
            href="#join"
            className="inline-flex items-center rounded-full bg-ink text-white px-6 py-3 text-sm 2xl:text-base font-semibold hover:bg-ink/90 transition w-fit"
          >
            Get Lyra Now
          </a>
        </div>
        <div className="mt-10 xl:mt-14 grid md:grid-cols-2 xl:grid-cols-3 gap-5 lg:gap-6 xl:gap-8">
          {steps.map((s) => (
            <div key={s.n} className="rounded-2xl bg-card border border-border p-7 2xl:p-10 shadow-card">
              <div className="font-display font-bold text-3xl 2xl:text-4xl text-primary">{s.n}</div>
              <h3 className="mt-3 font-display font-semibold text-lg 2xl:text-xl text-ink">{s.title}</h3>
              <p className="mt-2 text-sm 2xl:text-base text-ink-soft leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
