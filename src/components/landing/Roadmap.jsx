import { useInView } from "@/hooks/useInView";

const phases = [
  { q: "Q1 2025", title: "Foundation", desc: "Lyra token launch, smart contract audit completed." },
  { q: "Q2 2025", title: "Expansion", desc: "Exchange listings and staking program launch." },
  { q: "Q3 2025", title: "Ecosystem", desc: "Strategic partnerships and ecosystem growth." },
  { q: "Q4 2025", title: "Scaling", desc: "Community governance launch and global marketing push." },
];

export function Roadmap() {
  const { ref, inView } = useInView(0.15);

  return (
    <section id="roadmap" className="px-4 sm:px-6 lg:px-4 xl:px-8 2xl:px-0 py-20 sm:py-28 2xl:py-36">
      <div
        ref={ref}
        className="mx-auto max-w-xl sm:max-w-3xl lg:max-w-5xl xl:max-w-6xl 2xl:max-w-[100rem] rounded-3xl bg-gradient-to-br from-[oklch(0.32_0.07_255)] to-[oklch(0.22_0.05_255)] p-6 sm:p-8 lg:p-12 xl:p-16 2xl:p-20 text-white relative overflow-hidden shadow-2xl"
      >
        {/* Decorative backdrop glow elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none" />

        <div className={`text-center transition-all duration-700 ${inView ? "animate-fade-up" : "anim-hidden"}`}>
          <span className="text-xs 2xl:text-sm font-medium tracking-[0.2em] uppercase text-white/60">
            Roadmap
          </span>
          <h2 className="mt-2 font-display font-bold text-3xl sm:text-4xl lg:text-5xl 2xl:text-6xl">
            Our Journey Ahead
          </h2>
        </div>

        <div className="mt-12 lg:mt-14 grid sm:grid-cols-2 xl:grid-cols-4 gap-5 lg:gap-6 xl:gap-8">
          {phases.map((p, idx) => (
            <div
              key={p.q}
              style={{ animationDelay: `${idx * 150}ms` }}
              className={`relative group ${inView ? "animate-scale-pop" : "anim-hidden"}`}
            >
              {/* Circular bubble background with interactive hover animations */}
              <div className="aspect-square rounded-full bg-white/10 backdrop-blur border border-white/20 p-6 2xl:p-8 hover:bg-white/20 transition-all duration-500 flex flex-col items-center justify-center text-center relative overflow-hidden group-hover:scale-105 group-hover:border-white/40 shadow-lg hover:shadow-[0_15px_30px_rgba(255,255,255,0.06)]">
                {/* Glowing radial background hover effect */}
                <div className="absolute inset-0 bg-radial-gradient from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                {/* Q-Indicator with pulse-ring on the first active roadmap step */}
                <div className={`relative z-10 text-xs 2xl:text-sm font-semibold text-white/60 tracking-widest ${idx === 0 ? "animate-pulse-ring" : ""}`}>
                  {p.q}
                </div>
                <div className="relative z-10 mt-4 font-display font-semibold text-lg 2xl:text-xl text-white group-hover:translate-y-[-2px] transition-transform duration-300">
                  {p.title}
                </div>
                <p className="relative z-10 mt-3 text-xs 2xl:text-sm text-white/70 leading-relaxed max-w-[85%] group-hover:text-white transition-colors duration-300">
                  {p.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
