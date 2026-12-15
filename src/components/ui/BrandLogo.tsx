import Image from "next/image";

interface BrandLogoProps {
  variant?: "white" | "purple";
  priority?: boolean;
  size?: "header" | "footer";
}

export function BrandLogo({
  variant = "white",
  priority = false,
  size = "header",
}: BrandLogoProps) {
  const isPurple = variant === "purple";
  const src = isPurple
    ? "/brand/namo-logo-purple.png"
    : "/brand/namo-logo-white.png";

  const width = isPurple ? 716 : 553;
  const height = isPurple ? 238 : 206;

  return (
    <Image
      src={src}
      alt="Namo Gold & Diamond — Purity & Surety"
      width={width}
      height={height}
      unoptimized
      priority={priority}
      className={
        size === "header"
          ? "h-11 w-auto object-contain sm:h-[52px]"
          : "h-14 w-auto object-contain sm:h-16"
      }
    />
  );
}
