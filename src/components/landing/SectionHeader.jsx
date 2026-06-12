export function SectionHeader({ eyebrow, title, align = "center" }) {
  return (
    <div className={align === "center" ? "text-center" : "text-left"}>
      {eyebrow && (
        <span className="text-xs 2xl:text-sm font-medium tracking-[0.2em] uppercase text-ink-soft">
          {eyebrow}
        </span>
      )}
      <h2 className="mt-2 font-display font-bold text-3xl sm:text-4xl lg:text-5xl 2xl:text-6xl text-ink">
        {title}
      </h2>
    </div>
  );
}
