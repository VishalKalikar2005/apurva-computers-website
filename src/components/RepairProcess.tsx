import { REPAIR_PROCESS } from "@/config/business";
import { Reveal } from "@/components/MotionProvider";

export function RepairProcess() {
  return (
    <section
      id="process"
      className="border-b border-slate-200/80 bg-[#F8FAFC] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-sky-700">
              Our Repair Process
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-jakarta)] text-3xl font-bold tracking-tight text-[#0B1324] sm:text-4xl">
              Clear Steps from Request to Collection
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              We follow a straightforward, transparent four-step workflow so
              you stay informed at every stage.
            </p>
          </div>
        </Reveal>

        <div className="relative mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {REPAIR_PROCESS.map((item, idx) => (
            <Reveal key={item.step} delay={idx * 0.06} className="h-full">
              <div className="relative flex h-full flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-[0_2px_10px_rgba(11,19,36,0.03)]">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B1324] font-[family-name:var(--font-jakarta)] text-sm font-bold text-sky-400">
                    {item.step}
                  </span>
                  {idx < REPAIR_PROCESS.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="hidden h-px flex-1 bg-slate-200 ml-4 lg:block"
                    />
                  )}
                </div>

                <h3 className="mt-5 font-[family-name:var(--font-jakarta)] text-lg font-bold text-[#0B1324]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
