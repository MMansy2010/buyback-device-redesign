import React, { useState } from 'react';
import { ArrowRight, Leaf, RefreshCw } from 'lucide-react';
import { BUYBACK_MODELS, EDITORIAL_MEDIA, SUSTAINABILITY_STATS } from '../../data/homepageData';
import { useStore } from '../../context/StoreContext';

const CONDITIONS = [
  { id: 'flawless', label: 'Flawless', multiplier: 1.0 },
  { id: 'good', label: 'Good', multiplier: 0.86 },
  { id: 'fair', label: 'Fair', multiplier: 0.68 },
];

export const BuybackAndImpactSection: React.FC = () => {
  const { formatPrice, showToast } = useStore();
  const [modelId, setModelId] = useState(BUYBACK_MODELS[0].id);
  const [storageIdx, setStorageIdx] = useState(0);
  const [conditionId, setConditionId] = useState('flawless');

  const selectedModel = BUYBACK_MODELS.find((m) => m.id === modelId) || BUYBACK_MODELS[0];
  const storageOption = selectedModel.storages[storageIdx] || selectedModel.storages[0];
  const conditionOption = CONDITIONS.find((c) => c.id === conditionId) || CONDITIONS[0];

  const estimatedInr = Math.round(
    selectedModel.baseValueInr * storageOption.multiplier * conditionOption.multiplier
  );

  return (
    <>
      {/* Sell Your Device / Buyback Estimator */}
      <section id="sell-device" className="bg-[#0E1111] text-[#F7F7F5] py-16 md:py-24">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#10B981]">
                <RefreshCw className="w-3.5 h-3.5" />
                Sell Your Device · Buyback Loop
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-[-0.025em]">
                Turn your idle hardware into instant value.
              </h2>
              <p className="text-sm text-[#9CA3AF] leading-relaxed">
                Get an instant valuation, schedule doorstep pickup, and receive payout within 1 working day of facility inspection. If our lab revises the offer, you can decline for a free return.
              </p>
              <div className="pt-2 text-[11px] text-[#848B92]">
                * Interactive quote calculator below uses illustrative demo pricing.
              </div>
            </div>

            <div className="lg:col-span-7 p-6 md:p-8 rounded-2xl bg-[#171B1C] border border-[#262B2D] space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.06em] text-[#9CA3AF] mb-2">
                    1. Select Device
                  </label>
                  <select
                    value={modelId}
                    onChange={(e) => {
                      setModelId(e.target.value);
                      setStorageIdx(0);
                    }}
                    className="w-full h-11 px-3.5 rounded-xl bg-[#0E1111] border border-[#262B2D] text-sm text-[#F7F7F5] focus:outline-none focus:border-[#10B981]"
                  >
                    {BUYBACK_MODELS.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.brand} {m.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-[0.06em] text-[#9CA3AF] mb-2">
                    2. Storage Capacity
                  </label>
                  <div className="flex gap-2">
                    {selectedModel.storages.map((st, idx) => (
                      <button
                        key={st.label}
                        type="button"
                        onClick={() => setStorageIdx(idx)}
                        className={`flex-1 h-11 rounded-xl text-xs font-mono-tech font-medium border transition-colors cursor-pointer ${
                          storageIdx === idx
                            ? 'bg-[#0F766E] border-[#10B981] text-white'
                            : 'bg-[#0E1111] border-[#262B2D] text-[#9CA3AF] hover:text-white'
                        }`}
                      >
                        {st.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.06em] text-[#9CA3AF] mb-2">
                  3. Physical Condition
                </label>
                <div className="grid grid-cols-3 gap-2.5">
                  {CONDITIONS.map((cond) => (
                    <button
                      key={cond.id}
                      type="button"
                      onClick={() => setConditionId(cond.id)}
                      className={`py-2.5 px-3 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                        conditionId === cond.id
                          ? 'bg-[#0F766E] border-[#10B981] text-white'
                          : 'bg-[#0E1111] border-[#262B2D] text-[#9CA3AF] hover:text-white'
                      }`}
                    >
                      {cond.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-5 border-t border-[#262B2D] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-[11px] text-[#9CA3AF] block">
                    Illustrative Trade-In Estimate
                  </span>
                  <span className="font-mono-tech text-3xl font-semibold text-[#10B981]">
                    {formatPrice(estimatedInr)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    showToast(
                      `Demo trade-in quote locked: ${selectedModel.name} (${formatPrice(estimatedInr)})`
                    )
                  }
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#F7F7F5] text-[#111315] hover:bg-[#10B981] hover:text-[#0E1111] text-sm font-semibold transition-colors cursor-pointer"
                >
                  <span>Lock Demo Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sustainability Storytelling */}
      <section id="sustainability" className="bg-[#F7F7F5] py-16 md:py-20 border-b border-[#E2E4E0]">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#0F766E]">
                <Leaf className="w-3.5 h-3.5" />
                Circular Impact · Illustrative Estimates
              </span>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.025em] text-[#111315]">
                Extending the life of precision silicon.
              </h2>
            </div>
            <p className="text-xs text-[#5C636A] max-w-sm">
              Manufacturing accounts for the majority of a smartphone’s lifetime emissions. Extending hardware lifecycles keeps materials in circulation.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <div className="lg:col-span-5 relative min-h-[220px] rounded-2xl overflow-hidden border border-[#E2E4E0]">
              <img
                src={EDITORIAL_MEDIA.sustainability.url}
                alt={EDITORIAL_MEDIA.sustainability.alt}
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E1111]/80 via-[#0E1111]/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-[#F7F7F5]">
                <span className="text-[10px] font-mono-tech uppercase text-[#10B981]">
                  Circular Hardware Economy
                </span>
                <p className="text-xs mt-1 text-[#F7F7F5]/90">
                  Keeping flagship silicon in active use reduces demand for virgin mining and new-device manufacturing.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {SUSTAINABILITY_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="p-6 rounded-2xl bg-white border border-[#E2E4E0] flex flex-col justify-between"
                >
                  <div className="font-mono-tech text-3xl font-semibold text-[#0F766E]">
                    {stat.value}
                  </div>
                  <div className="mt-4">
                    <h3 className="font-display text-sm font-semibold text-[#111315]">
                      {stat.label}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#5C636A] leading-relaxed">{stat.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
