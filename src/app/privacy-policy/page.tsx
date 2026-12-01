import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BUSINESS_CONFIG } from "@/config/business";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Apurva Computers & Laptops (ACL) explaining how appointment enquiry information is collected and used.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <main className="flex-1 bg-[#F8FAFC] py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-sky-700 hover:text-sky-900"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <article className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-800">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Customer Data &amp; Appointment Enquiries</span>
            </div>

            <h1 className="mt-4 font-[family-name:var(--font-jakarta)] text-3xl font-bold tracking-tight text-[#0B1324]">
              Privacy Policy
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              {BUSINESS_CONFIG.fullBrandName} · Katraj, Pune
            </p>

            <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700">
              <section>
                <h2 className="font-[family-name:var(--font-jakarta)] text-lg font-semibold text-[#0B1324]">
                  1. Information We Collect
                </h2>
                <p className="mt-2">
                  When you submit a repair appointment request on this website,
                  we collect only the details you voluntarily provide in the
                  form: your full name, mobile number, email address, device
                  type, optional device brand, selected repair service, problem
                  description, preferred appointment date and time, and any
                  optional notes.
                </p>
              </section>

              <section>
                <h2 className="font-[family-name:var(--font-jakarta)] text-lg font-semibold text-[#0B1324]">
                  2. How We Use Your Information
                </h2>
                <p className="mt-2">
                  Your submitted details are used strictly to:
                </p>
                <ul className="mt-2 list-disc space-y-1.5 pl-5">
                  <li>
                    Review your repair enquiry and contact you to confirm your
                    appointment.
                  </li>
                  <li>
                    Send you an automated email summary confirming that your
                    appointment request was received.
                  </li>
                  <li>
                    Prepare for device diagnosis and communication when you
                    visit our Katraj service centre.
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="font-[family-name:var(--font-jakarta)] text-lg font-semibold text-[#0B1324]">
                  3. Data Storage &amp; Confidentiality
                </h2>
                <p className="mt-2">
                  Appointment enquiry records are stored securely on the server
                  and are not sold, rented, or shared with third-party marketers.
                  Access is restricted to authorized service personnel handling
                  your repair request.
                </p>
              </section>

              <section>
                <h2 className="font-[family-name:var(--font-jakarta)] text-lg font-semibold text-[#0B1324]">
                  4. Analytics &amp; Cookies
                </h2>
                <p className="mt-2">
                  We do not run advertising trackers. If optional website
                  analytics is enabled, analytics cookies are loaded only after
                  your consent.
                </p>
              </section>

              <section>
                <h2 className="font-[family-name:var(--font-jakarta)] text-lg font-semibold text-[#0B1324]">
                  5. Contact Us Regarding Your Information
                </h2>
                <p className="mt-2">
                  If you would like to update or remove an appointment enquiry
                  you submitted, please contact {BUSINESS_CONFIG.fullBrandName} at{" "}
                  <a
                    href={BUSINESS_CONFIG.phoneHref}
                    className="font-semibold text-sky-700 underline underline-offset-2"
                  >
                    {BUSINESS_CONFIG.phoneDisplay}
                  </a>{" "}
                  or visit us at {BUSINESS_CONFIG.address.singleLine}
                </p>
              </section>
            </div>
          </article>
        </div>
      </main>
      <Footer />
    </div>
  );
}
