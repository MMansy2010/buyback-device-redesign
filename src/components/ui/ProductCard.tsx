import React from 'react';
import { ShieldCheck, Plus, Eye } from 'lucide-react';
import type { Product } from '../../types/store';
import { useStore } from '../../context/StoreContext';
import { DeviceVisual } from './DeviceVisual';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { formatPrice, addToCart, navigate } = useStore();
  const savingsPct = Math.round(((product.msrpInr - product.priceInr) / product.msrpInr) * 100);

  const gradeBadgeStyle =
    product.grade === 'Pristine'
      ? 'bg-[#F7F7F5] text-[#111315] border-[#E2E4E0]'
      : product.grade === 'Excellent'
      ? 'bg-[#F7F7F5] text-[#111315] border-[#E2E4E0]'
      : 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]';

  const gradeDotColor =
    product.grade === 'Pristine'
      ? 'bg-[#10B981]'
      : product.grade === 'Excellent'
      ? 'bg-[#0F766E]'
      : 'bg-[#B45309]';

  return (
    <article
      className="group flex flex-col bg-white border border-[#E2E4E0] rounded-2xl overflow-hidden transition-all duration-300 hover:border-[#C9CCC6] hover:shadow-[0_16px_36px_rgba(17,19,21,0.07)]"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between px-4 pt-4 pb-2">
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium border ${gradeBadgeStyle}`}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${gradeDotColor}`} />
          {product.grade}
        </span>
        <span className="inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-semibold bg-[#ECFDF5] text-[#0F766E] font-mono-tech">
          Save {savingsPct}%
        </span>
      </div>

      {/* Media Stage */}
      <div
        onClick={() => navigate({ page: 'product', slug: product.slug })}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            navigate({ page: 'product', slug: product.slug });
          }
        }}
        aria-label={`View details for ${product.name}`}
        className="relative mx-4 mt-1 aspect-[4/3] rounded-xl bg-[#EFEFEA] overflow-hidden cursor-pointer"
      >
        <div className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.04]">
          <DeviceVisual
            deviceType={product.deviceType}
            imageUrl={product.imageUrl}
            alt={product.imageAlt}
          />
        </div>

        {/* Desktop hover quick actions */}
        <div className="hidden md:flex items-center gap-2 absolute bottom-3 left-1/2 -translate-x-1/2 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0E1111]/90 text-[#F7F7F5] text-xs font-medium backdrop-blur-sm">
            <Eye className="w-3.5 h-3.5" />
            View Specs
          </span>
        </div>
      </div>

      {/* Info Block */}
      <div className="flex flex-col flex-1 p-4 pt-3.5">
        <div className="text-[11px] uppercase tracking-[0.06em] text-[#5C636A] font-medium">
          {product.storage} · {product.unlockStatus}
        </div>
        <h3
          onClick={() => navigate({ page: 'product', slug: product.slug })}
          className="mt-1 text-base font-semibold text-[#111315] leading-snug cursor-pointer hover:text-[#0F766E] transition-colors"
        >
          {product.name}
        </h3>
        <p className="text-xs text-[#5C636A] mt-0.5">{product.colorName}</p>

        {/* Trust Telemetry Row */}
        <div className="mt-3.5 grid grid-cols-2 gap-2 p-2.5 rounded-xl bg-[#F7F7F5] border border-[#E2E4E0]">
          <div>
            <div className="flex items-center justify-between text-[11px] text-[#5C636A]">
              <span>Battery</span>
              <span className="font-mono-tech font-medium text-[#111315]">
                {product.batteryHealth}%
              </span>
            </div>
            <div className="mt-1.5 h-1 w-full rounded-full bg-[#E2E4E0] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#0F766E]"
                style={{ width: `${product.batteryHealth}%` }}
              />
            </div>
          </div>
          <div className="border-l border-[#E2E4E0] pl-2.5 flex flex-col justify-center">
            <div className="flex items-center gap-1 text-[11px] text-[#5C636A]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#0F766E] shrink-0" />
              <span>Warranty</span>
            </div>
            <div className="text-xs font-medium text-[#111315] mt-0.5 font-mono-tech">
              {product.warrantyMonths} Months
            </div>
          </div>
        </div>

        {/* Pricing & CTA Row */}
        <div className="mt-4 pt-3 border-t border-[#E2E4E0] flex items-end justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-semibold text-[#111315] font-mono-tech tracking-tight">
                {formatPrice(product.priceInr)}
              </span>
              <span className="text-xs text-[#848B92] line-through font-mono-tech">
                {formatPrice(product.msrpInr)}
              </span>
            </div>
            <span className="block text-[10px] text-[#5C636A] mt-0.5">
              32-Pt Checked · Demo Unit
            </span>
          </div>

          <button
            type="button"
            onClick={() => addToCart(product)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#111315] text-white text-xs font-medium hover:bg-[#0F766E] active:scale-[0.98] transition-all cursor-pointer shrink-0"
            aria-label={`Add ${product.name} to bag`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add</span>
          </button>
        </div>
      </div>
    </article>
  );
};
