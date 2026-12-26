import React from 'react';
import { X, ShieldCheck, BatteryCharging, Check, Plus } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { DeviceVisual } from '../ui/DeviceVisual';

export const QuickInspectModal: React.FC = () => {
  const { quickViewProduct, setQuickViewProduct, formatPrice, addToCart } = useStore();

  if (!quickViewProduct) return null;

  const savingsPct = Math.round(
    ((quickViewProduct.msrpInr - quickViewProduct.priceInr) / quickViewProduct.msrpInr) * 100
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-[#0E1111]/65 backdrop-blur-xs"
        onClick={() => setQuickViewProduct(null)}
      />
      <div className="relative w-full max-w-2xl bg-white rounded-2xl border border-[#E2E4E0] shadow-2xl overflow-hidden grid md:grid-cols-2">
        <button
          type="button"
          onClick={() => setQuickViewProduct(null)}
          className="absolute top-3.5 right-3.5 z-10 w-8 h-8 rounded-lg bg-[#F7F7F5] border border-[#E2E4E0] flex items-center justify-center text-[#111315] hover:border-[#C9CCC6] cursor-pointer"
          aria-label="Close inspection modal"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left Visual */}
        <div className="bg-[#EFEFEA] relative flex flex-col items-center justify-center min-h-[260px] overflow-hidden">
          <DeviceVisual
            imageUrl={quickViewProduct.imageUrl}
            alt={quickViewProduct.imageAlt}
            className="w-full h-full min-h-[260px]"
          />
          <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-md bg-white/90 backdrop-blur-xs border border-[#E2E4E0] text-[10px] font-mono-tech text-[#111315]">
            Illustrative Demo Photo
          </span>
        </div>

        {/* Right Specs */}
        <div className="p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-[#F7F7F5] border border-[#E2E4E0] text-[11px] font-medium text-[#111315]">
                Grade: {quickViewProduct.grade}
              </span>
              <span className="px-2 py-0.5 rounded bg-[#ECFDF5] text-[11px] font-mono-tech font-medium text-[#0F766E]">
                Save {savingsPct}%
              </span>
            </div>

            <h3 className="mt-3 font-display text-xl font-semibold text-[#111315]">
              {quickViewProduct.name}
            </h3>
            <p className="text-xs text-[#5C636A] mt-0.5">
              {quickViewProduct.storage} · {quickViewProduct.colorName} · {quickViewProduct.unlockStatus}
            </p>

            <div className="mt-4 grid grid-cols-2 gap-2 p-3 rounded-xl bg-[#F7F7F5] border border-[#E2E4E0]">
              <div className="flex items-center gap-2">
                <BatteryCharging className="w-4 h-4 text-[#0F766E] shrink-0" />
                <div>
                  <div className="text-[10px] text-[#5C636A]">Measured Battery</div>
                  <div className="text-xs font-mono-tech font-semibold text-[#111315]">
                    {quickViewProduct.batteryHealth}% Health
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 border-l border-[#E2E4E0] pl-2.5">
                <ShieldCheck className="w-4 h-4 text-[#0F766E] shrink-0" />
                <div>
                  <div className="text-[10px] text-[#5C636A]">Warranty</div>
                  <div className="text-xs font-mono-tech font-semibold text-[#111315]">
                    {quickViewProduct.warrantyMonths} Months
                  </div>
                </div>
              </div>
            </div>

            <ul className="mt-4 space-y-1.5">
              {quickViewProduct.highlights.map((item) => (
                <li key={item} className="flex items-center gap-2 text-xs text-[#5C636A]">
                  <Check className="w-3.5 h-3.5 text-[#0F766E] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 pt-4 border-t border-[#E2E4E0] flex items-center justify-between gap-3">
            <div>
              <div className="text-xl font-semibold font-mono-tech text-[#111315]">
                {formatPrice(quickViewProduct.priceInr)}
              </div>
              <div className="text-[11px] text-[#848B92] line-through font-mono-tech">
                MSRP {formatPrice(quickViewProduct.msrpInr)}
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                addToCart(quickViewProduct);
                setQuickViewProduct(null);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#0D645D] text-white text-xs font-medium transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Add to Bag
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
