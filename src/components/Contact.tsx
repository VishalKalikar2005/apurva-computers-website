import Link from "next/link";
import {
  MapPin,
  Phone,
  Navigation,
  Car,
  MessageCircle,
  CalendarCheck,
  ExternalLink,
} from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";
import { Reveal } from "@/components/MotionProvider";

export function Contact() {
  const mapQuery = encodeURIComponent(
    "Apurva Computers & Laptops, Shop No. 10, Tathe Complex, Near Rajmata Bhuyari Marg, Dattanagar, Katraj, Pune 411046"
  );

  return (
    <section id="contact" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-sky-700">
              Contact &amp; Location
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-jakarta)] text-3xl font-bold tracking-tight text-[#0B1324] sm:text-4xl">
              Visit Apurva Computers &amp; Laptops in Katraj, Pune
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Reach out by phone, WhatsApp, or visit our service centre in
              Dattanagar, Katraj with convenient two-wheeler and four-wheeler
              parking.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Business Contact & Address Card */}
          <Reveal className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8">
              <div className="space-y-6">
                <div>
                  <h3 className="font-[family-name:var(--font-jakarta)] text-xl font-bold text-[#0B1324]">
                    {BUSINESS_CONFIG.fullBrandName}
                  </h3>
                  <p className="mt-1 text-xs font-medium uppercase tracking-wider text-sky-700">
                    Laptop &amp; Computer Repair Service Centre
                  </p>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-sky-600"
                    aria-hidden="true"
                  />
                  <address className="not-italic text-sm leading-relaxed text-slate-700">
                    {BUSINESS_CONFIG.address.formattedLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone
                    className="mt-0.5 h-5 w-5 shrink-0 text-sky-600"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                      Phone
                    </p>
                    <a
                      href={BUSINESS_CONFIG.phoneHref}
                      className="mt-0.5 inline-block text-base font-bold text-[#0B1324] transition-colors hover:text-sky-700"
                    >
                      {BUSINESS_CONFIG.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-white p-4">
                  <Car
                    className="mt-0.5 h-5 w-5 shrink-0 text-sky-600"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold text-[#0B1324]">
                      Parking Available
                    </p>
                    <p className="mt-0.5 text-xs text-slate-600">
                      {BUSINESS_CONFIG.parkingInfo}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={BUSINESS_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0B1324] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#13203b]"
                >
                  <Navigation className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  <span>Get Directions</span>
                </a>

                <a
                  href={BUSINESS_CONFIG.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-[#0B1324] transition-colors hover:bg-slate-50"
                >
                  <MessageCircle
                    className="h-4 w-4 text-emerald-600"
                    aria-hidden="true"
                  />
                  <span>WhatsApp ACL</span>
                </a>

                <Link
                  href="/#appointment"
                  className="sm:col-span-2 inline-flex items-center justify-center gap-2 rounded-lg bg-[#0284c7] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0369a1]"
                >
                  <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Book a Repair Appointment Online</span>
                </Link>
              </div>
            </div>
          </Reveal>

          {/* Google Maps Location Panel */}
          <Reveal delay={0.08} className="relative z-0 lg:col-span-7">
            <div className="relative z-0 flex h-full min-h-[380px] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm">
              <div className="relative flex-1 min-h-[320px]">
                <iframe
                  title="Apurva Computers & Laptops Location Map in Katraj, Pune"
                  src={`https://maps.google.com/maps?q=${mapQuery}&t=&z=16&ie=UTF8&iwloc=&output=embed`}
                  className="h-full w-full min-h-[320px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-white px-5 py-3.5">
                <p className="text-xs text-slate-600">
                  Near Rajmata Bhuyari Marg, Dattanagar, Katraj, Pune – 411046
                </p>
                <a
                  href={BUSINESS_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-sky-900"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
