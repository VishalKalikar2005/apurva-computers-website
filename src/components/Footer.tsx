import Link from "next/link";
import { MapPin, Phone, ExternalLink } from "lucide-react";
import { AclLogo } from "@/components/AclLogo";
import { BUSINESS_CONFIG, SERVICES } from "@/config/business";

interface FooterProps {
  onSelectService?: (serviceTitle: string) => void;
}

export function Footer({ onSelectService }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-slate-800 bg-[#0B1324] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 pt-14 pb-24 sm:px-6 sm:pb-14 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <AclLogo variant="light" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Trusted laptop repair, desktop &amp; All-in-One PC servicing,
              chip-level motherboard solutions, body fabrication, and laptop
              accessories in Katraj, Pune.
            </p>
            <div className="mt-5 flex items-center gap-2 text-xs text-slate-400">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-sky-400" />
              <span>{BUSINESS_CONFIG.parkingInfo}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-[family-name:var(--font-jakarta)] text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/#home" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/#about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/#services"
                  className="hover:text-white transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/#why-choose-us"
                  className="hover:text-white transition-colors"
                >
                  Why Choose Us
                </Link>
              </li>
              <li>
                <Link
                  href="/#appointment"
                  className="hover:text-white transition-colors"
                >
                  Book Appointment
                </Link>
              </li>
              <li>
                <Link
                  href="/#contact"
                  className="hover:text-white transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h3 className="font-[family-name:var(--font-jakarta)] text-sm font-semibold uppercase tracking-wider text-white">
              Repair Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  {onSelectService ? (
                    <button
                      type="button"
                      onClick={() => onSelectService(service.title)}
                      className="text-left hover:text-white transition-colors cursor-pointer"
                    >
                      {service.title}
                    </button>
                  ) : (
                    <Link
                      href="/#services"
                      className="hover:text-white transition-colors"
                    >
                      {service.title}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* NAP Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="font-[family-name:var(--font-jakarta)] text-sm font-semibold uppercase tracking-wider text-white">
              Service Centre
            </h3>
            <div className="mt-4 space-y-3 text-sm">
              <a
                href={BUSINESS_CONFIG.phoneHref}
                className="flex items-center gap-2.5 font-semibold text-white hover:text-sky-400 transition-colors"
              >
                <Phone className="h-4 w-4 text-sky-400" aria-hidden="true" />
                <span>{BUSINESS_CONFIG.phoneDisplay}</span>
              </a>

              <div className="flex items-start gap-2.5 text-slate-400">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-sky-400"
                  aria-hidden="true"
                />
                <address className="not-italic leading-relaxed">
                  {BUSINESS_CONFIG.address.singleLine}
                </address>
              </div>

              <a
                href={BUSINESS_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400 hover:text-sky-300 transition-colors"
              >
                <span>View on Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-800 pt-7 text-xs text-slate-400 sm:flex-row sm:items-center sm:pr-44">
          <p>
            © {currentYear} {BUSINESS_CONFIG.fullBrandName}. All rights
            reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy-policy"
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/#appointment"
              className="hover:text-white transition-colors"
            >
              Request Appointment
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
