"use client";

import Script from "next/script";
import { useSyncExternalStore } from "react";
import { ShieldCheck } from "lucide-react";
import type { Messages } from "@/lib/i18n/messages";
import { CONSENT_STORAGE_KEY } from "@/lib/analytics";
import { Button } from "@/components/ui/button";

interface ConsentBannerProps {
  messages: Messages["consent"];
}

type ConsentState = "server" | "unknown" | "accepted" | "essential";

const CONSENT_EVENT = "namo-consent-change";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CONSENT_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CONSENT_EVENT, callback);
  };
}

function getSnapshot(): ConsentState {
  const saved = window.localStorage.getItem(CONSENT_STORAGE_KEY);
  if (saved === "accepted" || saved === "essential") {
    return saved;
  }
  return "unknown";
}

function getServerSnapshot(): ConsentState {
  return "server";
}

export function ConsentBanner({ messages }: ConsentBannerProps) {
  const status = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const choose = (choice: "accepted" | "essential") => {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
    window.dispatchEvent(new Event(CONSENT_EVENT));
  };

  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;

  return (
    <>
      {status === "accepted" && gaId ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${gaId}');`}
          </Script>
        </>
      ) : null}

      {status === "accepted" && pixelId ? (
        <Script id="meta-pixel-init" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${pixelId}');fbq('track','PageView');`}
        </Script>
      ) : null}

      {status === "unknown" ? (
        <aside
          aria-label="Cookie consent"
          className="fixed bottom-16 left-4 right-4 z-40 mx-auto max-w-xl rounded-[16px] border border-[#B48CCC] bg-[#2D1545]/95 p-4 shadow-2xl backdrop-blur-md md:bottom-4 md:left-4 md:right-auto"
        >
          <p className="flex items-start gap-2 text-xs leading-relaxed text-[#F4E4FC]">
            <ShieldCheck
              className="mt-0.5 h-4 w-4 shrink-0 text-[#F4CC6C]"
              aria-hidden="true"
            />
            <span>{messages.message}</span>
          </p>
          <div className="mt-3 flex flex-wrap gap-2.5">
            <Button
              type="button"
              size="sm"
              variant="goldSolid"
              onClick={() => choose("accepted")}
            >
              {messages.accept}
            </Button>
            <Button
              type="button"
              size="sm"
              variant="goldOutline"
              onClick={() => choose("essential")}
            >
              {messages.essential}
            </Button>
          </div>
        </aside>
      ) : null}
    </>
  );
}
