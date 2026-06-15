import heroBg from "@/assets/hero-spheres.jpg";
import person from "@/assets/person-laptop.jpg";

export function Hero() {
  return (
    <section className="px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-0 pt-6 xl:pt-8">
      <div className="mx-auto max-w-xl sm:max-w-3xl lg:max-w-5xl xl:max-w-6xl 2xl:max-w-[100rem] relative overflow-hidden rounded-3xl shadow-hero">
        {/* Background image */}
        <img
          src={heroBg}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          width={1536}
          height={896}
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-[oklch(0.25_0.06_255/0.7)] via-[oklch(0.3_0.07_255/0.55)] to-[oklch(0.2_0.05_255/0.7)]" />

        {/* Floating particle orbs */}
        <div
          className="absolute top-10 left-10 h-28 w-28 rounded-full bg-gradient-to-br from-primary/30 to-accent/20 blur-2xl pointer-events-none animate-float-a"
        />
        <div
          className="absolute top-1/2 right-16 h-40 w-40 rounded-full bg-gradient-to-br from-accent/25 to-primary/15 blur-3xl pointer-events-none animate-float-b delay-300"
        />
        <div
          className="absolute bottom-16 left-1/3 h-24 w-24 rounded-full bg-gradient-to-br from-[oklch(0.6_0.12_240)]/30 to-transparent blur-2xl pointer-events-none animate-float-c delay-600"
        />

        <div className="relative px-6 sm:px-8 lg:px-10 xl:px-16 2xl:px-20 py-16 sm:py-20 lg:py-24 xl:py-32 2xl:py-40 grid xl:grid-cols-[1.4fr_1fr] gap-10 xl:gap-14 2xl:gap-16 items-center">
          <div className="text-white">
            {/* Badge */}
            <span className="inline-flex items-center rounded-full bg-white/10 backdrop-blur px-3 py-1 text-xs font-medium border border-white/20 animate-fade-in delay-100">
              ✦ Next-Gen Utility Token
            </span>

            {/* Headline with shimmer effect */}
            <h1 className="mt-6 font-display font-bold text-4xl sm:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl leading-[1.05] animate-fade-up delay-200">
              <span className="animate-shimmer">Lyra</span>
              {" "}— Powering
              <br />
              Everyday Utility
            </h1>

            <p className="mt-6 max-w-xl 2xl:max-w-2xl text-base sm:text-lg 2xl:text-xl text-white/80 animate-fade-up delay-400">
              A simple, secure token built for real-world payments, rewards, and access. Designed to
              make digital value feel as natural as cash.
            </p>

            <div className="mt-8 flex flex-wrap gap-3 2xl:gap-4 animate-fade-up delay-600">
              <a
                href="#join"
                className="inline-flex items-center rounded-full bg-white text-ink px-6 py-3 text-sm 2xl:text-base font-semibold
                           hover:bg-white/90 hover:scale-105 active:scale-95 transition-all duration-200 shadow-lg"
              >
                Get Started
              </a>
              <a
                href="#about"
                className="inline-flex items-center rounded-full border border-white/30 text-white px-6 py-3 text-sm 2xl:text-base font-semibold
                           hover:bg-white/10 hover:border-white/60 hover:scale-105 active:scale-95 transition-all duration-200"
              >
                Learn More →
              </a>
            </div>
          </div>

          {/* Person image — slide from right */}
          <div className="hidden xl:block animate-slide-right delay-300">
            <div className="relative rounded-2xl overflow-hidden border border-white/20 shadow-2xl
                            hover:scale-[1.02] hover:shadow-[0_0_40px_oklch(0.55_0.12_245/0.4)] transition-all duration-500">
              {/* Image glow ring */}
              <div className="absolute inset-0 rounded-2xl ring-1 ring-white/20 pointer-events-none z-10" />
              <img
                src={person}
                alt="Person using Lyra"
                className="w-full h-64 sm:h-72 xl:h-80 object-cover"
                loading="lazy"
                width={768}
                height={512}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
