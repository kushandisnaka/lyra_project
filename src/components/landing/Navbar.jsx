import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = ["About", "Features", "Tokenomics", "Roadmap", "Community", "FAQ"];

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/60 animate-slide-down">
      <nav className="mx-auto max-w-full lg:max-w-6xl xl:max-w-7xl 2xl:max-w-[100rem] px-4 sm:px-6 lg:px-4 xl:px-8 2xl:px-0 h-16 2xl:h-20 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 group">
          <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary to-accent animate-logo-pulse transition-transform group-hover:scale-110" />
          <span className="font-display font-bold text-lg 2xl:text-2xl tracking-tight">LYRA</span>
        </a>
        <ul className="hidden md:flex items-center gap-8 2xl:gap-12">
          {links.map((l, i) => (
            <li key={l} style={{ animationDelay: `${80 * i}ms` }} className="animate-fade-in">
              <a
                href={`#${l.toLowerCase()}`}
                className="relative text-sm 2xl:text-base text-ink-soft hover:text-ink transition-colors
                           after:absolute after:left-0 after:-bottom-0.5 after:h-px after:w-0 after:bg-primary
                           after:transition-all after:duration-300 hover:after:w-full"
              >
                {l}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#join"
          className="hidden md:inline-flex items-center rounded-full bg-primary text-primary-foreground
                     px-5 py-2 2xl:px-7 2xl:py-3 text-sm 2xl:text-base font-medium
                     hover:opacity-90 hover:scale-105 active:scale-95 transition-all duration-200 animate-fade-in delay-500"
        >
          Join Now
        </a>
        <button className="md:hidden p-2" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>
      {open && (
        <div className="md:hidden border-t border-border bg-background animate-fade-up">
          <ul className="px-4 py-4 space-y-3">
            {links.map((l) => (
              <li key={l}>
                <a
                  href={`#${l.toLowerCase()}`}
                  onClick={() => setOpen(false)}
                  className="block text-sm text-ink-soft hover:text-ink transition-colors"
                >
                  {l}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#join"
                className="block rounded-full bg-primary text-primary-foreground px-5 py-2 text-sm font-medium text-center"
              >
                Join Now
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
