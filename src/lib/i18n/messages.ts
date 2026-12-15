import en from "@/messages/en.json";
import mr from "@/messages/mr.json";
import type { Locale } from "./config";

export type Messages = typeof en;

const dictionaries: Record<Locale, Messages> = {
  en,
  mr,
};

export function getMessages(locale: Locale): Messages {
  return dictionaries[locale] ?? dictionaries.mr;
}
