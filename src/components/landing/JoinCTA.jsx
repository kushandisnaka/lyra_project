import { Twitter, MessageCircle, Send } from "lucide-react";
import { useInView } from "@/hooks/useInView";

export function JoinCTA() {
  const { ref, inView } = useInView(0.15);

  const socials = [
    { Icon: Twitter, label: "Twitter", href: "#" },
    { Icon: Send, label: "Telegram", href: "#" },
    { Icon: MessageCircle, label: "Discord", href: "#" },
  ];

  return (
    <section id="community" className="px-4 sm:px-6 lg:px-4 xl:px-8 2xl:px-0 py-12 2xl:py-16">
      <div
        id="join"
        ref={ref}
        className={`mx-auto max-w-xl sm:max-w-3xl lg:max-w-5xl xl:max-w-6xl 2xl:max-w-[100rem] rounded-3xl bg-gradient-to-br from-[oklch(0.4_0.08_255)] to-[oklch(0.28_0.06_255)] px-6 sm:px-10 lg:px-12 2xl:px-16 py-12 sm:py-16 2xl:py-20 text-center text-white relative overflow-hidden transition-all duration-700 shadow-2xl ${
          inView ? "animate-fade-up" : "anim-hidden"
        }`}
      >
        {/* Animated backdrop glow layer */}
        <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-transparent to-accent/15 opacity-60 animate-glow-pulse pointer-events-none" />

        <span className="relative z-10 text-xs 2xl:text-sm font-medium tracking-[0.2em] uppercase text-white/60">
          Community
        </span>
        <h2 className="relative z-10 mt-2 font-display font-bold text-3xl sm:text-4xl 2xl:text-5xl">
          Join the Lyra Movement
        </h2>
        <p className="relative z-10 mt-3 text-white/70 max-w-xl 2xl:max-w-2xl 2xl:text-lg mx-auto leading-relaxed">
          Connect with builders, holders, and partners shaping the future of everyday utility.
        </p>

        <div className="relative z-10 mt-8 2xl:mt-12 flex justify-center gap-4 2xl:gap-6">
          {socials.map(({ Icon, label, href }, i) => (
            <a
              key={label}
              href={href}
              title={label}
              aria-label={label}
              style={{ animationDelay: `${400 + i * 100}ms` }}
              className={`h-12 w-12 2xl:h-14 2xl:w-14 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 hover:border-white/30 grid place-items-center transition-all duration-300 hover:scale-115 hover:-translate-y-1 active:scale-95 shadow-md ${
                inView ? "animate-scale-pop" : "anim-hidden"
              }`}
            >
              <Icon className="h-5 w-5 2xl:h-6 2xl:w-6 text-white transition-transform duration-300 hover:rotate-12" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
