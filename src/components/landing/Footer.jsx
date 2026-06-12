export function Footer() {
  return (
    <footer className="px-4 sm:px-6 lg:px-4 xl:px-8 2xl:px-0 pb-10 2xl:pb-14">
      <div className="mx-auto max-w-full lg:max-w-6xl xl:max-w-7xl 2xl:max-w-[100rem] rounded-3xl bg-gradient-to-br from-[oklch(0.3_0.06_255)] to-[oklch(0.2_0.05_255)] px-6 sm:px-12 lg:px-16 2xl:px-20 py-10 2xl:py-14 text-white">
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-[1.5fr_1fr_1fr_1fr] 2xl:gap-12">
          <div>
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-white/20" />
              <span className="font-display font-bold text-lg">LYRA</span>
            </div>
            <p className="mt-4 text-sm 2xl:text-base text-white/70 max-w-xs">
              Powering everyday utility with a simple, secure, and scalable token.
            </p>
          </div>
          {[
            { title: "Quick Links", items: ["About", "Features", "Roadmap", "FAQ"] },
            { title: "Resources", items: ["Whitepaper", "Docs", "Blog", "Support"] },
            { title: "Legal", items: ["Terms", "Privacy", "Cookies", "Disclosures"] },
          ].map((c) => (
            <div key={c.title}>
              <div className="text-sm 2xl:text-base font-semibold mb-3">{c.title}</div>
              <ul className="space-y-2 text-sm 2xl:text-base text-white/70">
                {c.items.map((i) => (
                  <li key={i}>
                    <a href="#" className="hover:text-white transition">
                      {i}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 2xl:mt-14 pt-6 2xl:pt-8 border-t border-white/10 text-xs 2xl:text-sm text-white/50 flex flex-wrap justify-between gap-2">
          <span>© {new Date().getFullYear()} Lyra. All rights reserved.</span>
          <span>Built for everyday utility.</span>
        </div>
      </div>
    </footer>
  );
}
