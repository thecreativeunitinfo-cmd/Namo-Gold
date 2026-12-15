interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "left",
  tone = "dark",
}: SectionHeaderProps) {
  const isCentered = align === "center";
  const isLight = tone === "light";

  return (
    <div className={isCentered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p
        className={`font-label text-xs font-semibold uppercase tracking-[0.12em] ${
          isLight ? "text-[#8A5F0A]" : "text-[#F4CC6C]"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-2 text-2xl font-semibold leading-[1.25] sm:text-[32px] ${
          isLight ? "text-[#442C6C]" : "text-[#FCE4B4]"
        }`}
      >
        {title}
      </h2>
      <div
        className={`mt-3 h-[2px] w-14 rounded-full bg-gradient-to-r from-[#F4CC6C] via-[#CC9C44] to-[#B47C14] ${
          isCentered ? "mx-auto" : ""
        }`}
        aria-hidden="true"
      />
      {subtitle ? (
        <p
          className={`mt-4 text-base leading-relaxed ${
            isLight ? "text-[#442C6C]/85" : "text-[#F4E4FC]/90"
          }`}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
