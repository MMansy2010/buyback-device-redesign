import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Play, X, ChevronDown, ArrowRight } from 'lucide-react';
import { FAQ_ITEMS, ILLUSTRATIVE_TESTIMONIALS } from '../../data/homepageData';
import type { TestimonialItem } from '../../types/store';

export const TestimonialsAndFaqSection: React.FC = () => {
  const [activeVideo, setActiveVideo] = useState<TestimonialItem | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activeVideo) setActiveVideo(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeVideo]);

  return (
    <>
      {/* Customer Video Testimonials */}
      <section id="testimonials" className="bg-white py-16 md:py-24 border-b border-[#E2E4E0]">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#0F766E]">
                Customer Stories · Illustrative Studio Demos
              </span>
              <h2 className="mt-2 font-display text-3xl md:text-4xl font-semibold tracking-[-0.025em] text-[#111315]">
                Verified by real workflows.
              </h2>
            </div>
            <p className="text-xs text-[#5C636A] max-w-xs">
              Sample customer video stories illustrating unboxing, battery telemetry, and trade-in speed.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {ILLUSTRATIVE_TESTIMONIALS.map((item) => (
              <article
                key={item.id}
                className="group rounded-2xl bg-[#F7F7F5] border border-[#E2E4E0] overflow-hidden flex flex-col justify-between"
              >
                {/* Video Preview Stage */}
                <button
                  type="button"
                  onClick={() => setActiveVideo(item)}
                  className="relative h-52 w-full flex flex-col justify-between p-5 text-left cursor-pointer overflow-hidden bg-[#0E1111]"
                  aria-label={`Play illustrative story from ${item.name}`}
                >
                  <img
                    src={item.imageUrl}
                    alt={item.imageAlt}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0E1111]/90 via-[#0E1111]/45 to-[#0E1111]/30" />

                  <div className="relative z-10 flex items-center justify-between w-full">
                    <span className="px-2.5 py-1 rounded-md bg-black/60 backdrop-blur-xs text-[#F7F7F5] text-[10px] font-mono-tech">
                      {item.batteryReported}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-black/60 backdrop-blur-xs text-[#D1D5DB] text-[10px] font-mono-tech">
                      {item.duration}
                    </span>
                  </div>

                  <div className="relative z-10 flex items-center gap-3">
                    <span className="w-11 h-11 rounded-full bg-white text-[#111315] flex items-center justify-center shadow-lg transition-transform group-hover:scale-105">
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    </span>
                    <div className="text-[#F7F7F5]">
                      <div className="text-xs font-medium opacity-85">Watch Demo Story</div>
                      <div className="text-sm font-semibold">{item.deviceBought}</div>
                    </div>
                  </div>
                </button>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <p className="text-sm text-[#111315] leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <div className="mt-4 pt-3 border-t border-[#E2E4E0] flex items-center justify-between text-xs">
                    <div>
                      <span className="font-semibold text-[#111315]">{item.name}</span>
                      <span className="text-[#5C636A]"> · {item.role}</span>
                    </div>
                    <span className="text-[#848B92]">{item.city}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Video Demo Modal */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Demo video story from ${activeVideo.name}`}
        >
          <div
            className="fixed inset-0 bg-[#0E1111]/75 backdrop-blur-xs"
            onClick={() => setActiveVideo(null)}
          />
          <div className="relative w-full max-w-lg rounded-2xl bg-[#0E1111] text-[#F7F7F5] border border-[#262B2D] p-6 shadow-2xl">
            <button
              type="button"
              onClick={() => setActiveVideo(null)}
              className="absolute top-4 right-4 w-8 h-8 rounded-lg bg-[#171B1C] border border-[#262B2D] flex items-center justify-center text-[#F7F7F5] cursor-pointer"
              aria-label="Close video preview"
            >
              <X className="w-4 h-4" />
            </button>
            <span className="text-[11px] font-mono-tech text-[#10B981]">
              ILLUSTRATIVE VIDEO STORY · {activeVideo.duration}
            </span>
            <h3 className="mt-2 font-display text-xl font-semibold">
              {activeVideo.name} — {activeVideo.deviceBought}
            </h3>
            <div className="mt-4 h-48 rounded-xl bg-[#171B1C] border border-[#262B2D] flex flex-col items-center justify-center p-6 text-center">
              <Play className="w-8 h-8 text-[#10B981] mb-2" />
              <p className="text-xs text-[#9CA3AF] max-w-sm">
                &ldquo;{activeVideo.quote}&rdquo;
              </p>
              <span className="mt-3 text-[10px] font-mono-tech text-[#848B92]">
                Simulated video player for Phase 3 demo showcase
              </span>
            </div>
          </div>
        </div>
      )}

      {/* FAQs */}
      <section id="faq" className="bg-[#F7F7F5] py-16 md:py-24">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4 space-y-3">
              <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#0F766E]">
                Clarity First
              </span>
              <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] text-[#111315]">
                Frequently asked questions.
              </h2>
              <p className="text-sm text-[#5C636A]">
                Everything you need to know about our 32-point lab diagnostics, battery floor, and buyback payouts.
              </p>
            </div>

            <div className="lg:col-span-8 space-y-3">
              {FAQ_ITEMS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="rounded-2xl bg-white border border-[#E2E4E0] overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      aria-expanded={isOpen}
                      className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <div>
                        <span className="block text-[10px] font-mono-tech uppercase text-[#0F766E] mb-0.5">
                          {faq.category}
                        </span>
                        <span className="font-display text-sm md:text-base font-semibold text-[#111315]">
                          {faq.question}
                        </span>
                      </div>
                      <ChevronDown
                        className={`w-4 h-4 text-[#5C636A] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-5 pt-1 text-xs md:text-sm text-[#5C636A] leading-relaxed border-t border-[#E2E4E0]/70">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Pre-Footer Conversion Banner */}
          <div className="mt-16 p-8 md:p-12 rounded-3xl bg-[#0F766E] text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <h3 className="font-display text-2xl md:text-3xl font-semibold tracking-tight">
                Ready for verified circular hardware?
              </h3>
              <p className="text-sm text-[#ECFDF5]/90">
                Explore certified flagships with measured battery health or lock in a trade-in valuation in under 60 seconds.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href="#featured"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-[#111315] text-sm font-semibold hover:bg-[#F7F7F5] transition-colors"
              >
                <span>Shop Certified</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#sell-device"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0E1111]/30 border border-white/25 text-white text-sm font-medium hover:bg-[#0E1111]/50 transition-colors"
              >
                Sell Your Device
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
