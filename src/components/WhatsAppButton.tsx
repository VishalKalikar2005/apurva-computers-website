"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowUp, MessageCircle, Phone, CalendarCheck } from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";

export function WhatsAppButton() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 480);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Desktop & Tablet Floating Utility Stack (WhatsApp + Scroll-to-Top) */}
      <div className="fixed bottom-20 right-4 z-40 flex flex-col items-end gap-2.5 sm:bottom-6 sm:right-6">
        {showScrollTop && (
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0B1324] shadow-md transition-all hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-sky-500 cursor-pointer"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </button>
        )}

        <a
          href={BUSINESS_CONFIG.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with ACL on WhatsApp"
          className="group inline-flex items-center gap-2 rounded-full bg-[#16A34A] px-4 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(22,163,74,0.28)] transition-all hover:bg-[#15803d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
        >
          <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span className="hidden sm:inline">WhatsApp ACL</span>
        </a>
      </div>

      {/* Mobile Sticky Action Bar: Call Now + Book Appointment */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-3 py-2.5 backdrop-blur-md shadow-[0_-4px_16px_rgba(11,19,36,0.08)] sm:hidden">
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={BUSINESS_CONFIG.phoneHref}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-xs font-semibold text-[#0B1324]"
          >
            <Phone className="h-4 w-4 text-sky-600" aria-hidden="true" />
            <span>Call Now</span>
          </a>
          <Link
            href="/#appointment"
            className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0284c7] px-3 py-2.5 text-xs font-semibold text-white"
          >
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            <span>Book Appointment</span>
          </Link>
        </div>
      </div>
    </>
  );
}
