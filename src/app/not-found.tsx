import Link from "next/link";
import { ArrowLeft, Phone, CalendarCheck } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BUSINESS_CONFIG } from "@/config/business";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <main className="flex flex-1 items-center justify-center bg-[#F8FAFC] bg-lab-grid px-4 py-20">
        <div className="mx-auto max-w-lg rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-10">
          <p className="font-[family-name:var(--font-jakarta)] text-xs font-semibold uppercase tracking-widest text-sky-700">
            Error 404
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-jakarta)] text-3xl font-bold tracking-tight text-[#0B1324]">
            Page Not Found
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            The page you requested could not be found. Return to the Apurva
            Computers &amp; Laptops homepage or book a repair appointment
            directly.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0B1324] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#13203b]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
            <Link
              href="/#appointment"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0284c7] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0369a1]"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              <span>Book Appointment</span>
            </Link>
          </div>

          <div className="mt-6 border-t border-slate-100 pt-5 text-xs text-slate-500">
            Need help right away? Call{" "}
            <a
              href={BUSINESS_CONFIG.phoneHref}
              className="inline-flex items-center gap-1 font-semibold text-sky-700 hover:underline"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{BUSINESS_CONFIG.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
