"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Phone, CalendarCheck } from "lucide-react";
import { AclLogo } from "@/components/AclLogo";
import { BUSINESS_CONFIG } from "@/config/business";

const NAV_LINKS = [
  { label: "Home", href: "/#home" },
  { label: "About Us", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Why Choose Us", href: "/#why-choose-us" },
  { label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header
      className={`sticky top-0 z-50 isolate w-full transition-all duration-200 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-[0_1px_12px_rgba(11,19,36,0.05)]"
          : "bg-white border-b border-slate-100"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <AclLogo variant="dark" />

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-[#0B1324] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-500 rounded"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href={BUSINESS_CONFIG.phoneHref}
            className="inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-[#0B1324] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
          >
            <Phone className="h-4 w-4 text-sky-600" aria-hidden="true" />
            <span>{BUSINESS_CONFIG.phoneDisplay}</span>
          </a>
          <Link
            href="/#appointment"
            className="inline-flex items-center gap-2 rounded-lg bg-[#0B1324] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#13203b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
          >
            <CalendarCheck className="h-4 w-4 text-sky-400" aria-hidden="true" />
            <span>Book an Appointment</span>
          </Link>
        </div>

        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          <a
            href={BUSINESS_CONFIG.phoneHref}
            aria-label={`Call ${BUSINESS_CONFIG.phoneDisplay}`}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-[#0B1324] transition-colors hover:bg-slate-100"
          >
            <Phone className="h-3.5 w-3.5 shrink-0 text-sky-600" aria-hidden="true" />
            <span>Call Now</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-sky-500"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-slate-200 bg-white lg:hidden"
          >
            <div className="mx-auto max-w-7xl space-y-1 px-4 py-4 sm:px-6">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className="block rounded-lg px-3 py-2.5 text-base font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-[#0B1324]"
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-3 grid grid-cols-1 gap-2.5 border-t border-slate-100 pt-3 sm:grid-cols-2">
                <a
                  href={BUSINESS_CONFIG.phoneHref}
                  onClick={closeMenu}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0B1324]"
                >
                  <Phone className="h-4 w-4 text-sky-600" aria-hidden="true" />
                  <span>Call {BUSINESS_CONFIG.phoneDisplay}</span>
                </a>
                <Link
                  href="/#appointment"
                  onClick={closeMenu}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0284c7] px-4 py-2.5 text-sm font-semibold text-white"
                >
                  <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Book an Appointment</span>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
