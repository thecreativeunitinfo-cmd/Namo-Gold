import { Gem } from "lucide-react";

export function HeroLuxuryBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Rich Velvet Purple Gradient Mesh */}
      <div className="absolute inset-0 bg-[linear-gradient(128deg,#220D35_0%,#441B5D_44%,#612A92_80%,#2D1545_100%)]" />

      {/* Subtle Ambient Glow Left */}
      <div className="absolute bottom-[-140px] left-[-100px] h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(180,140,204,0.16)_0%,rgba(97,42,146,0.18)_45%,transparent_72%)] blur-2xl" />

      {/* Diagonal Faceted Gold Light Rays (pure CSS) */}
      <div className="absolute inset-0 bg-[repeating-linear-gradient(118deg,rgba(244,204,108,0.035)_0px,rgba(244,204,108,0.035)_1px,transparent_1px,transparent_72px)]" />

      {/* Delicate Top-Left Editorial Framing & Diamond Jewels */}
      <div className="absolute top-6 left-6 hidden h-20 w-20 border-t border-l border-[#F4CC6C]/35 sm:block" />
      <div className="absolute top-5 left-28 hidden h-2 w-2 rotate-45 bg-[#F4CC6C]/60 sm:block" />
      <div className="absolute bottom-10 left-12 hidden h-2.5 w-2.5 rotate-45 border border-[#F4CC6C]/60 sm:block" />

      {/* Bottom Metallic Gold Border Line */}
      <div className="gold-gradient-bg absolute inset-x-0 bottom-0 h-[2px] opacity-80" />
    </div>
  );
}

export function PurpleGoldAura() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Ambient Royal Purple & Warm Gold radial halos */}
      <div className="animate-aura absolute -top-28 -right-24 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(244,204,108,0.16)_0%,rgba(97,42,146,0.22)_45%,transparent_72%)] blur-2xl" />
      <div className="absolute -bottom-32 -left-24 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(97,42,146,0.45)_0%,rgba(45,21,69,0.2)_55%,transparent_75%)] blur-2xl" />

      {/* Architectural Concentric Gold Rings (pure UI geometry) */}
      <div className="absolute -top-24 -right-24 h-[360px] w-[360px] rounded-full border border-[#F4CC6C]/12" />
      <div className="absolute -top-16 -right-16 h-[290px] w-[290px] rounded-full border border-dashed border-[#CC9C44]/18" />
      <div className="absolute -bottom-24 -left-24 h-[320px] w-[320px] rounded-full border border-[#B48CCC]/12" />

      {/* Pure CSS Diamond Facet Corner Accent */}
      <div className="absolute right-10 bottom-10 h-24 w-24 rotate-45 border border-[#F4CC6C]/20">
        <div className="m-3 h-[calc(100%-1.5rem)] w-[calc(100%-1.5rem)] border border-dashed border-[#CC9C44]/25" />
      </div>
    </div>
  );
}

export function IvoryLatticeBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Subtle purple & gold ambient tint corners on white */}
      <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(97,42,146,0.06)_0%,transparent_70%)]" />
      <div className="absolute -bottom-20 -right-20 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(204,156,68,0.1)_0%,transparent_70%)]" />

      {/* Concentric geometric gold rings */}
      <div className="absolute top-8 right-8 hidden h-48 w-48 rounded-full border border-[#CC9C44]/15 lg:block" />
      <div className="absolute top-12 right-12 hidden h-40 w-40 rounded-full border border-dashed border-[#612A92]/12 lg:block" />

      {/* Corner filigree L-brackets */}
      <div className="absolute top-5 left-5 h-8 w-8 border-t-2 border-l-2 border-[#CC9C44]/35" />
      <div className="absolute bottom-5 right-5 h-8 w-8 border-r-2 border-b-2 border-[#CC9C44]/35" />
    </div>
  );
}

export function GoldDiamondDivider({
  tone = "dark",
}: {
  tone?: "dark" | "light";
}) {
  const lineClass =
    tone === "light"
      ? "from-transparent via-[#CC9C44]/70 to-transparent"
      : "from-transparent via-[#F4CC6C]/70 to-transparent";

  return (
    <div
      aria-hidden="true"
      className="my-6 flex items-center justify-center gap-3"
    >
      <div className={`h-[1px] w-24 bg-gradient-to-r ${lineClass} sm:w-40`} />
      <Gem
        className={`h-4 w-4 ${
          tone === "light" ? "text-[#CC9C44]" : "text-[#F4CC6C]"
        }`}
        strokeWidth={1.75}
      />
      <div className={`h-[1px] w-24 bg-gradient-to-r ${lineClass} sm:w-40`} />
    </div>
  );
}

export function GoldCornerBrackets() {
  return (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2.5 left-2.5 h-4 w-4 border-t-[1.5px] border-l-[1.5px] border-[#F4CC6C]/70"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2.5 right-2.5 h-4 w-4 border-t-[1.5px] border-r-[1.5px] border-[#F4CC6C]/70"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2.5 left-2.5 h-4 w-4 border-b-[1.5px] border-l-[1.5px] border-[#F4CC6C]/70"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-2.5 bottom-2.5 h-4 w-4 border-r-[1.5px] border-b-[1.5px] border-[#F4CC6C]/70"
      />
    </>
  );
}
