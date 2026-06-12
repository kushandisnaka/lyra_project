import orb from "@/assets/orb.jpg";
import { SectionHeader } from "./SectionHeader";

export function WhatIsLyra() {
  return (
    <section id="about" className="px-4 sm:px-6 lg:px-4 xl:px-8 2xl:px-0 py-20 sm:py-28 2xl:py-36">
      <div className="mx-auto max-w-xl sm:max-w-3xl lg:max-w-5xl xl:max-w-6xl 2xl:max-w-[100rem] grid md:grid-cols-2 gap-6 lg:gap-16 xl:gap-20 items-center">
        <div className="relative rounded-3xl overflow-hidden bg-secondary aspect-square max-w-md mx-auto md:mx-0 " >
          <img
            src={orb}
            alt="Lyra orb"
            className="w-full h-full object-cover"
            loading="lazy"
            width={768}
            height={768}
          />
        </div>
        <div>
          <SectionHeader eyebrow="About" title="What is Lyra?" align="left" />
          <p className="mt-6 text-base sm:text-lg 2xl:text-xl text-ink-soft leading-relaxed">
            Lyra is a utility-first digital token engineered for clarity and speed. It bridges
            everyday transactions with blockchain efficiency — no jargon, no friction.
          </p>
          <p className="mt-4 text-base sm:text-lg 2xl:text-xl text-ink-soft leading-relaxed">
            From peer-to-peer payments to loyalty rewards and secure access control, Lyra adapts to
            the way people actually use money today.
          </p>
        </div>
      </div>
    </section>
  );
}
