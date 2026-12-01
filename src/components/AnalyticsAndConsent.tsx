"use client";

import { useSyncExternalStore } from "react";
import Script from "next/script";

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();
const CONSENT_STORAGE_KEY = "acl_analytics_consent";
const CONSENT_EVENT = "acl-consent-change";

type ConsentValue = "accepted" | "declined" | null;

function subscribeConsent(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CONSENT_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CONSENT_EVENT, callback);
  };
}

function getConsentSnapshot(): ConsentValue {
  try {
    const saved = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (saved === "accepted" || saved === "declined") {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted browsers
  }
  return null;
}

function getServerConsentSnapshot(): ConsentValue | "server" {
  return "server";
}

export function AnalyticsAndConsent() {
  const consent = useSyncExternalStore<ConsentValue | "server">(
    subscribeConsent,
    getConsentSnapshot,
    getServerConsentSnapshot
  );

  if (!GA_MEASUREMENT_ID) {
    return null;
  }

  const handleChoice = (choice: "accepted" | "declined") => {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
    } catch {
      // Ignore storage write errors
    }
    window.dispatchEvent(new Event(CONSENT_EVENT));
  };

  return (
    <>
      {consent === "accepted" && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(
              GA_MEASUREMENT_ID
            )}`}
            strategy="afterInteractive"
          />
          <Script id="acl-ga-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_MEASUREMENT_ID}', { anonymize_ip: true });
            `}
          </Script>
        </>
      )}

      {consent === null && (
        <aside
          aria-label="Cookie consent"
          className="fixed bottom-16 left-4 right-4 z-50 mx-auto max-w-lg rounded-xl border border-slate-200 bg-white p-4 shadow-xl sm:bottom-6 sm:left-6 sm:right-auto"
        >
          <p className="text-xs leading-relaxed text-slate-700">
            We use analytics cookies only if you allow them to help us improve
            our service centre website.
          </p>
          <div className="mt-3 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => handleChoice("declined")}
              className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Decline
            </button>
            <button
              type="button"
              onClick={() => handleChoice("accepted")}
              className="rounded-lg bg-[#0B1324] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#13203b] cursor-pointer"
            >
              Accept Analytics
            </button>
          </div>
        </aside>
      )}
    </>
  );
}
