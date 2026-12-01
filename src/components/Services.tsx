"use client";

import Image from "next/image";
import {
  Laptop,
  Monitor,
  Cpu,
  Wrench,
  Package,
  ArrowRight,
  Check,
} from "lucide-react";
import { SERVICES, type ServiceItem } from "@/config/business";
import { Reveal } from "@/components/MotionProvider";

const ICON_MAP = {
  Laptop,
  Monitor,
  Cpu,
  Wrench,
  Package,
};

interface ServicesProps {
  onBookService: (serviceTitle: string) => void;
}

export function Services({ onBookService }: ServicesProps) {
  const featuredServices = SERVICES.slice(0, 3);
  const specializedServices = SERVICES.slice(3);

  const renderCard = (
    service: ServiceItem,
    index: number,
    hasImage: boolean
  ) => {
    const Icon = ICON_MAP[service.iconName];

    return (
      <Reveal key={service.id} delay={index * 0.05} className="h-full">
        <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-200 hover:border-sky-300 hover:shadow-[0_12px_32px_rgba(11,19,36,0.07)]">
          {hasImage && service.image && (
            <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-100 bg-slate-100">
              <Image
                src={service.image}
                alt={service.imageAlt || service.title}
                fill
                loading="lazy"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
          )}

          <div className="flex flex-1 flex-col p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-sky-100 bg-sky-50 text-sky-700">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-sky-700">
                  {service.tagline}
                </p>
                <h3 className="font-[family-name:var(--font-jakarta)] text-lg font-bold text-[#0B1324]">
                  {service.title}
                </h3>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              {service.description}
            </p>

            <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
              {service.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs font-medium text-slate-700"
                >
                  <Check
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-600"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-6">
              <button
                type="button"
                onClick={() => onBookService(service.title)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-[#0B1324] transition-all hover:border-[#0284c7] hover:bg-[#0284c7] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 cursor-pointer"
              >
                <span>Book Service</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </article>
      </Reveal>
    );
  };

  return (
    <section id="services" className="bg-[#F8FAFC] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-sky-700">
              Our Services
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-jakarta)] text-3xl font-bold tracking-tight text-[#0B1324] sm:text-4xl">
              Complete Laptop, Desktop &amp; Chip-Level Care
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Practical hardware diagnostics, component-level electronics
              repair, structural fabrication, and accessories under one roof in
              Katraj, Pune.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredServices.map((service, index) =>
            renderCard(service, index, true)
          )}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {specializedServices.map((service, index) =>
            renderCard(service, index + 3, false)
          )}
        </div>
      </div>
    </section>
  );
}
