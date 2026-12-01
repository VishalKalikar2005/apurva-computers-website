import Image from "next/image";
import Link from "next/link";
import { MapPin, ArrowRight, Phone } from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";
import { Reveal } from "@/components/MotionProvider";

export function About() {
  return (
    <section
      id="about"
      className="border-t border-slate-200/80 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Workshop / Electronics Lab Photo */}
          <Reveal className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-[0_14px_40px_rgba(11,19,36,0.08)]">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/electronics-lab.jpg"
                  alt="Skilled technician inspecting a laptop motherboard under a stereo microscope inside an electronics laboratory"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="border-t border-slate-200 bg-white px-5 py-3.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-sky-700">
                  Electronics Laboratory · Katraj, Pune
                </p>
                <p className="mt-0.5 text-sm text-slate-600">
                  Structured diagnostics for laptops, desktops, and
                  motherboards.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Story & Local Trust Column */}
          <Reveal delay={0.08} className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-sky-700">
              About Apurva Computers &amp; Laptops
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-jakarta)] text-3xl font-bold tracking-tight text-[#0B1324] sm:text-4xl">
              Your Trusted Local Computer Repair Partner
            </h2>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-600">
              <p>
                Apurva Computers &amp; Laptops (ACL) is a dedicated computer and
                laptop repair service centre in Katraj, Pune, built around
                quality workmanship, practical hardware expertise, and honest
                communication.
              </p>
              <p>
                Whether your device requires everyday laptop troubleshooting,
                desktop or All-in-One PC servicing, structural body fabrication,
                or detailed chip-level motherboard diagnostics, our skilled and
                qualified staff work in a well-equipped electronics laboratory
                to assess the problem accurately.
              </p>
              <p>
                We believe in a transparent repairing process—explaining the
                diagnosis clearly and discussing the repair path with you
                before proceeding.
              </p>
            </div>

            <div className="mt-7 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 sm:p-5">
              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-sky-600"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold text-[#0B1324]">
                    Visit Our Service Centre in Dattanagar, Katraj
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    {BUSINESS_CONFIG.address.singleLine}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0B1324] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#13203b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
              >
                <span>Contact Service Centre</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <a
                href={BUSINESS_CONFIG.phoneHref}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0B1324] transition-colors hover:bg-slate-50"
              >
                <Phone className="h-4 w-4 text-sky-600" aria-hidden="true" />
                <span>{BUSINESS_CONFIG.phoneDisplay}</span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
