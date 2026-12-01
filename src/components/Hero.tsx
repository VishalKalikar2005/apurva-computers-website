"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Phone,
  MapPin,
  Cpu,
  Car,
  ShieldCheck,
} from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-200/80 bg-white bg-lab-grid"
    >
      {/* Subtle directional light wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-gradient-to-b from-sky-50/70 via-white/30 to-transparent"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Editorial Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 xl:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50/90 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-sky-900">
              <MapPin className="h-3.5 w-3.5 text-sky-600" aria-hidden="true" />
              <span>Service Centre · Dattanagar, Katraj, Pune</span>
            </div>

            <h1 className="mt-6 font-[family-name:var(--font-jakarta)] text-3xl font-bold tracking-tight text-[#0B1324] sm:text-4xl lg:text-[3.1rem] lg:leading-[1.1]">
              Expert Laptop &amp; Computer Repair Services You Can Trust.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              From everyday laptop repairs to advanced chip-level solutions,
              Apurva Computers &amp; Laptops delivers reliable, transparent, and
              professional computer repair services in Katraj, Pune.
            </p>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <Link
                href="/#appointment"
                className="inline-flex items-center justify-center gap-2.5 rounded-lg bg-[#0284c7] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_6px_20px_rgba(2,132,199,0.22)] transition-all hover:bg-[#0369a1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
              >
                <span>Book a Repair Appointment</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <a
                href={BUSINESS_CONFIG.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-[#0B1324] transition-colors hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
              >
                <Phone className="h-4 w-4 text-sky-600" aria-hidden="true" />
                <span>Call Us Now · {BUSINESS_CONFIG.phoneDisplay}</span>
              </a>
            </div>

            {/* Grounded Trust & Facility Indicators */}
            <div className="mt-10 grid grid-cols-1 gap-3 border-t border-slate-200/90 pt-6 sm:grid-cols-3">
              <div className="flex items-center gap-2.5 text-xs font-medium text-slate-700">
                <ShieldCheck
                  className="h-4 w-4 shrink-0 text-sky-600"
                  aria-hidden="true"
                />
                <span>Transparent Repair Process</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs font-medium text-slate-700">
                <Cpu
                  className="h-4 w-4 shrink-0 text-sky-600"
                  aria-hidden="true"
                />
                <span>Electronics &amp; IC-Level Lab</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs font-medium text-slate-700">
                <Car
                  className="h-4 w-4 shrink-0 text-sky-600"
                  aria-hidden="true"
                />
                <span>2 &amp; 4-Wheeler Parking</span>
              </div>
            </div>
          </motion.div>

          {/* Visual Hardware Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-6 xl:col-span-6"
          >
            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-[#0B1324] p-2 shadow-[0_20px_50px_rgba(11,19,36,0.12)]">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-900">
                <Image
                  src="/images/hero-workbench.jpg"
                  alt="Precision laptop repair workbench with anti-static ESD mat and diagnostic multimeter at Apurva Computers & Laptops in Katraj, Pune"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 px-3 py-3 text-xs text-slate-200">
                <div className="flex items-center gap-2">
                  <span className="inline-block h-2 w-2 rounded-full bg-sky-400" />
                  <span className="font-medium text-white">
                    Apurva Computers &amp; Laptops (ACL)
                  </span>
                </div>
                <span className="text-slate-400">
                  Shop No. 10, Tathe Complex, Katraj
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
