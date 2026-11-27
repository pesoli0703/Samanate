import React from "react";
import {
  MessageSquareText,
  Compass,
  HardHat,
  CheckCircle2,
} from "lucide-react";
import { CONSTRUCTION_PROCESS } from "@/lib/company";
import { Reveal } from "./Reveal";

const STEP_ICONS = [
  <MessageSquareText key="consult" className="w-6 h-6" />,
  <Compass key="design" className="w-6 h-6" />,
  <HardHat key="execute" className="w-6 h-6" />,
  <CheckCircle2 key="deliver" className="w-6 h-6" />,
];

export function ProcessSection() {
  return (
    <section className="py-20 lg:py-28 bg-concrete bg-architectural-grid border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl mb-14">
            <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.22em] text-gold-hover mb-3">
              <span className="w-6 h-0.5 bg-gold" aria-hidden="true" />
              <span>Our Construction Process</span>
            </div>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-navy leading-tight">
              A Structured Four-Stage Path From Concept to Handover
            </h2>
          </div>
        </Reveal>

        <div className="relative">
          {/* Desktop Connecting Datum Line */}
          <div
            className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-0.5 bg-slate-300"
            aria-hidden="true"
          >
            <div className="h-full w-full bg-gradient-to-r from-gold via-navy to-gold opacity-70" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 relative">
            {CONSTRUCTION_PROCESS.map((item, idx) => (
              <Reveal key={item.step} delayMs={idx * 90}>
                <div className="bg-white border border-slate-200 p-7 h-full flex flex-col justify-between shadow-sm hover:border-navy/40 transition-colors relative">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 bg-navy text-gold flex items-center justify-center relative z-10 shadow-sm">
                        {STEP_ICONS[idx]}
                      </div>
                      <span className="font-heading font-extrabold text-3xl text-slate-200 select-none">
                        {item.step}
                      </span>
                    </div>

                    <h3 className="font-heading font-extrabold text-xl text-navy mb-3">
                      {item.title}
                    </h3>
                    <p className="text-sm text-charcoal/80 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-gold-hover">
                    <span className="w-2 h-2 bg-gold" aria-hidden="true" />
                    <span>Stage {item.step}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
