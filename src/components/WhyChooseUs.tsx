import {
  ShieldCheck,
  Microscope,
  Award,
  ClipboardCheck,
  Car,
} from "lucide-react";
import { STRENGTHS } from "@/config/business";
import { Reveal } from "@/components/MotionProvider";

const STRENGTH_ICONS = {
  ShieldCheck,
  Microscope,
  Award,
  ClipboardCheck,
  Car,
};

export function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      className="relative bg-[#0B1324] bg-lab-grid-dark py-20 text-white sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">
                Why Choose ACL
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-jakarta)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Built on Technical Rigour &amp; Transparent Service
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-slate-300">
              Every aspect of our Katraj service centre is structured for
              reliable diagnostics, clear communication, and convenient visits.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
          {STRENGTHS.map((item, idx) => {
            const Icon = STRENGTH_ICONS[item.iconName];
            const spanClass =
              idx < 3
                ? "lg:col-span-2"
                : idx === 3
                ? "lg:col-span-3"
                : "md:col-span-2 lg:col-span-3";

            return (
              <Reveal key={item.id} delay={idx * 0.05} className={spanClass}>
                <div className="flex h-full flex-col rounded-xl border border-white/10 bg-[#111C33]/90 p-6 transition-colors duration-200 hover:border-sky-400/40">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-sky-400/20 bg-sky-500/10 text-sky-400">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-[family-name:var(--font-jakarta)] text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
