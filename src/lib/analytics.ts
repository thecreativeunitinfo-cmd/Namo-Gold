"use client";

export type AnalyticsEventName =
  | "tap_call"
  | "tap_directions"
  | "click_whatsapp"
  | "submit_enquiry"
  | "view_collection"
  | "submit_career_application"
  | "toggle_language";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export const CONSENT_STORAGE_KEY = "namo_cookie_consent_v1";

export function hasAnalyticsConsent(): boolean {
  if (typeof window === "undefined") return false;
  return window.localStorage.getItem(CONSENT_STORAGE_KEY) === "accepted";
}

export function trackEvent(
  event: AnalyticsEventName,
  params: Record<string, string | number | boolean> = {}
): void {
  if (typeof window === "undefined" || !hasAnalyticsConsent()) return;
  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", event, params);
    }
    if (typeof window.fbq === "function") {
      window.fbq("trackCustom", event, params);
    }
  } catch {
    // Non-blocking telemetry
  }
}
