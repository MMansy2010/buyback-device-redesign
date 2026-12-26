import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { EDITORIAL_MEDIA, INSPECTION_GROUPS, REFURBISHMENT_STEPS } from '../../data/homepageData';

export const InspectionAndProcessSection: React.FC = () => {
  const [activeGroupId, setActiveGroupId] = useState(INSPECTION_GROUPS[0].id);
  const activeGroup = INSPECTION_GROUPS.find((g) => g.id === activeGroupId) || INSPECTION_GROUPS[0];

  return (
    <section id="inspection" className="bg-[#0E1111] text-[#F7F7F5] py-16 md:py-24 border-y border-[#262B2D]">
      <div className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12 space-y-16 md:space-y-20">
        {/* Part 1: 32-Point Quality Inspection Matrix */}
        <div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#10B981]">
                Engineering Protocol
              </span>
              <h2 className="mt-2 font-display text-3xl md:text-4xl font-semibold tracking-[-0.025em]">
                The 32-Point Quality Inspection.
              </h2>
            </div>
            <p className="text-sm text-[#9CA3AF] max-w-md">
              Every device passes a standardized 32-checkpoint diagnostic sweep before receiving its grade and battery telemetry report.
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 mb-6">
            {INSPECTION_GROUPS.map((group) => {
              const active = group.id === activeGroup.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => setActiveGroupId(group.id)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0F766E] border-[#10B981] text-white'
                      : 'bg-[#171B1C] border-[#262B2D] text-[#9CA3AF] hover:text-[#F7F7F5]'
                  }`}
                >
                  {group.label}
                </button>
              );
            })}
          </div>

          {/* 8 Checkpoints Grid */}
          <div className="p-6 md:p-8 rounded-2xl bg-[#171B1C] border border-[#262B2D]">
            <p className="text-xs md:text-sm text-[#9CA3AF] mb-6">{activeGroup.subtitle}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {activeGroup.points.map((pt) => (
                <div
                  key={pt.code}
                  className="p-4 rounded-xl bg-[#0E1111] border border-[#262B2D] flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono-tech text-[11px] text-[#10B981]">
                      CHK-{pt.code}
                    </span>
                    <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-[#F7F7F5]">{pt.name}</h3>
                    <p className="text-xs text-[#9CA3AF] mt-1 leading-relaxed">{pt.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Part 2: Electronics Testing Lab Photography & 4-Step Refurbishment Process */}
        <div className="pt-12 border-t border-[#262B2D] space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-5">
              <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#10B981]">
                Lab Workflow &amp; Diagnostics
              </span>
              <h3 className="mt-2 font-display text-2xl md:text-3xl font-semibold tracking-tight">
                From trade-in intake to sealed dispatch.
              </h3>
              <p className="mt-3 text-sm text-[#9CA3AF] leading-relaxed">
                Every unit passes through ESD-safe diagnostic benches for board-level telemetry, optical calibration, and ultrasonic sanitization before sealing.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 gap-4">
              <div className="relative h-44 sm:h-52 rounded-2xl overflow-hidden border border-[#262B2D]">
                <img
                  src={EDITORIAL_MEDIA.labBanner.url}
                  alt={EDITORIAL_MEDIA.labBanner.alt}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E1111]/80 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 text-[10px] font-mono-tech text-[#F7F7F5]">
                  Board &amp; RF Telemetry · Illustrative Photo
                </span>
              </div>
              <div className="relative h-44 sm:h-52 rounded-2xl overflow-hidden border border-[#262B2D]">
                <img
                  src={EDITORIAL_MEDIA.labDetail.url}
                  alt={EDITORIAL_MEDIA.labDetail.alt}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E1111]/80 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 text-[10px] font-mono-tech text-[#F7F7F5]">
                  Component QC Bench · Illustrative Photo
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {REFURBISHMENT_STEPS.map((item) => (
              <div
                key={item.step}
                className="p-6 rounded-2xl bg-[#171B1C] border border-[#262B2D] flex flex-col justify-between"
              >
                <span className="font-mono-tech text-xs text-[#10B981]">STEP {item.step}</span>
                <div className="mt-5">
                  <h4 className="font-display text-base font-semibold text-[#F7F7F5]">
                    {item.title}
                  </h4>
                  <p className="text-xs text-[#9CA3AF] mt-2 leading-relaxed">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
