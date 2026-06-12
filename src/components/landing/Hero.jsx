import heroBg from "@/assets/hero-spheres.jpg";
import person from "@/assets/person-laptop.jpg";

export function Hero() {
  return (
    <section className="px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-0 pt-6 xl:pt-8">
      <div className="mx-auto max-w-xl sm:max-w-3xl lg:max-w-5xl xl:max-w-6xl 2xl:max-w-[100rem] relative overflow-hidden rounded-3xl shadow-hero">
        <img
          src={heroBg}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          width={1536}
          height={896}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[oklch(0.25_0.06_255/0.7)] via-[oklch(0.3_0.07_255/0.55)] to-[oklch(0.2_0.05_255/0.7)]" />
        <div className="relative px-6 sm:px-8 lg:px-10 xl:px-16 2xl:px-20 py-16 sm:py-20 lg:py-24 xl:py-32 2xl:py-40 grid xl:grid-cols-[1.4fr_1fr] gap-10 xl:gap-14 2xl:gap-16 items-center">
          <div className="text-white">
            <span className="inline-flex items-center rounded-full bg-white/10 backdrop-blur px-3 py-1 text-xs font-medium border border-white/20">
              Next-Gen Utility Token
            </span>
            <h1 className="mt-6 font-display font-bold text-4xl sm:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl leading-[1.05]">
              Lyra — Powering
              <br />
              Everyday Utility
            </h1>
            <p className="mt-6 max-w-xl 2xl:max-w-2xl text-base sm:text-lg 2xl:text-xl text-white/80">
              A simple, secure token built for real-world payments, rewards, and access. Designed to
              make digital value feel as natural as cash.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 2xl:gap-4">
              <a
                href="#join"
                className="inline-flex items-center rounded-full bg-white text-ink px-6 py-3 text-sm 2xl:text-base font-semibold hover:bg-white/90 transition"
              >
                Get Started
              </a>
              <a
                href="#about"
                className="inline-flex items-center rounded-full border border-white/30 text-white px-6 py-3 text-sm 2xl:text-base font-semibold hover:bg-white/10 transition"
              >
                Learn More
              </a>
            </div>
          </div>
          <div className="hidden xl:block">
            <div className="relative rounded-2xl overflow-hidden border border-white/20 shadow-2xl">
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
