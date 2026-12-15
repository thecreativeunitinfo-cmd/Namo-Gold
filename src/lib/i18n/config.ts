export const locales = ["mr", "en"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "mr";

export function isValidLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function resolveLocale(value: string): Locale {
  return isValidLocale(value) ? value : defaultLocale;
}
