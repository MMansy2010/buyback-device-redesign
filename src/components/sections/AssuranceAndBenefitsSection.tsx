import React from 'react';
import { BatteryCharging, ShieldCheck, Check } from 'lucide-react';
import { CERTIFIED_BENEFITS } from '../../data/homepageData';

export const AssuranceAndBenefitsSection: React.FC = () => {
  return (
    <section id="assurance" className="bg-[#F7F7F5] py-16 md:py-24 border-b border-[#E2E4E0]">
      <div className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Battery Health Assurance + Warranty Card */}
          <div className="lg:col-span-5 space-y-5">
            <div className="p-6 md:p-8 rounded-2xl bg-white border border-[#E2E4E0] shadow-[0_8px_24px_rgba(17,19,21,0.04)]">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F766E]">
                  <BatteryCharging className="w-4 h-4" />
                  Battery Health Assurance
                </span>
                <span className="font-mono-tech text-[11px] px-2 py-0.5 rounded bg-[#ECFDF5] text-[#0F766E]">
                  ≥85% Floor
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-semibold text-[#111315]">
                Verified cell capacity, never guesswork.
              </h3>
              <p className="mt-2 text-sm text-[#5C636A] leading-relaxed">
                Every unit’s battery management IC is audited for remaining full-charge capacity and thermal stability. Units below 85% are rejected or fitted with fresh cells.
              </p>

              {/* Visual Capacity Scale */}
              <div className="mt-6 space-y-3 pt-5 border-t border-[#E2E4E0]">
                {[
                  { label: 'Pristine Flagship Tier', range: '93% – 99%', width: '96%' },
                  { label: 'Excellent Standard Tier', range: '88% – 94%', width: '90%' },
                  { label: 'Minimum Certified Floor', range: '85%+', width: '85%' },
                ].map((tier) => (
                  <div key={tier.label}>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-[#111315] font-medium">{tier.label}</span>
                      <span className="font-mono-tech text-[#0F766E]">{tier.range}</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-[#EFEFEA] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#0F766E]"
                        style={{ width: tier.width }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Warranty Protection Card */}
            <div className="p-6 rounded-2xl bg-[#0E1111] text-[#F7F7F5] border border-[#262B2D]">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#10B981]">
                <ShieldCheck className="w-4 h-4" />
                <span>Warranty Protection</span>
              </div>
              <h4 className="mt-2 font-display text-lg font-semibold">
                Up to 12 Months Hardware &amp; Battery Cover
              </h4>
              <ul className="mt-3 space-y-1.5 text-xs text-[#9CA3AF]">
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#10B981] shrink-0" />
                  <span>Covers display, logic board, speakers, and charging ICs</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#10B981] shrink-0" />
                  <span>Printed warranty terms included on every invoice</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right: Certified Refurbished Benefits */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#0F766E]">
                Why Certified Refurbished
              </span>
              <h2 className="mt-2 font-display text-3xl md:text-4xl font-semibold tracking-[-0.025em] text-[#111315]">
                Built for buyers who inspect the details.
              </h2>
              <p className="mt-3 text-sm md:text-base text-[#5C636A] max-w-xl">
                We replace vague second-hand promises with transparent unit telemetry, predictable grading, and straightforward return protection.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CERTIFIED_BENEFITS.map((benefit, idx) => (
                <div
                  key={benefit.title}
                  className="p-6 rounded-2xl bg-white border border-[#E2E4E0]"
                >
                  <span className="font-mono-tech text-xs text-[#0F766E]">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-[#111315]">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-xs md:text-sm text-[#5C636A] leading-relaxed">
                    {benefit.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
