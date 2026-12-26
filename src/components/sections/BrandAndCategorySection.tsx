import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { BRAND_PARTNERS } from '../../data/homepageData';
import { CATEGORIES } from '../../data/catalog';
import { useStore } from '../../context/StoreContext';
import { DeviceVisual } from '../ui/DeviceVisual';
import { Reveal } from '../ui/Reveal';

const CATEGORY_FILTER_MAP: Record<string, string> = {
  'Smartphones': 'Smartphones',
  'Laptops & Workstations': 'Laptops',
  'Tablets & iPads': 'Tablets',
  'Smartwatches': 'Smartwatches',
  'Audio & ANC': 'Audio & ANC',
  'Cameras': 'Cameras',
  'Gaming Consoles': 'Gaming Consoles',
  'Accessories': 'Accessories',
};

export const BrandAndCategorySection: React.FC = () => {
  const { formatPrice, navigate } = useStore();

  const featuredCats = CATEGORIES.filter((c) => c.featured);
  const compactCats = CATEGORIES.filter((c) => !c.featured);

  return (
    <>
      {/* Brand Partnerships Strip */}
      <section className="bg-[#F7F7F5] border-b border-[#E2E4E0]">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12 py-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#5C636A]">
              Supported Hardware Ecosystems
            </span>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-4 md:gap-8 items-center">
              {BRAND_PARTNERS.map((brand) => (
                <div key={brand.name} className="flex flex-col">
                  <span className="font-display text-sm font-semibold text-[#111315]">
                    {brand.name}
                  </span>
                  <span className="text-[10px] text-[#848B92]">{brand.note}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Category */}
      <section id="categories" className="bg-[#F7F7F5] py-16 md:py-24">
        <Reveal className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#0F766E]">
                Hardware Categories
              </span>
              <h2 className="mt-2 font-display text-3xl md:text-4xl font-semibold tracking-[-0.025em] text-[#111315]">
                Shop by device architecture.
              </h2>
            </div>
            <p className="text-sm text-[#5C636A] max-w-md">
              Every category undergoes tailored hardware diagnostics. Sample counts below reflect our illustrative demo catalog.
            </p>
          </div>

          {/* 2 Large Flagship Category Tiles */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
            {featuredCats.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => navigate({ page: 'shop', category: CATEGORY_FILTER_MAP[cat.name] })}
                className="group relative flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-4 sm:gap-6 p-5 sm:p-6 md:p-8 rounded-2xl bg-white border border-[#E2E4E0] hover:border-[#C9CCC6] hover:shadow-[0_16px_36px_rgba(17,19,21,0.06)] transition-all overflow-hidden text-left cursor-pointer"
              >
                <div className="space-y-2 z-10 min-w-0">
                  <span className="inline-block text-[11px] font-mono-tech text-[#0F766E] bg-[#ECFDF5] px-2.5 py-0.5 rounded-md">
                    From {formatPrice(cat.startingInr)}
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#111315]">
                    {cat.name}
                  </h3>
                  <p className="text-xs md:text-sm text-[#5C636A] max-w-xs">
                    {cat.subtitle}
                  </p>
                  <div className="pt-2 inline-flex items-center gap-1 text-xs font-medium text-[#111315] group-hover:text-[#0F766E]">
                    <span>Explore {cat.sampleCount} demo units</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>

                <div className="w-full h-40 sm:w-36 sm:h-32 md:w-44 md:h-36 rounded-xl overflow-hidden shrink-0 transition-transform duration-300 group-hover:scale-105 bg-[#EFEFEA]">
                  <DeviceVisual imageUrl={cat.imageUrl} alt={cat.imageAlt} />
                </div>
              </button>
            ))}
          </div>

          {/* 6 Compact Category Tiles */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
            {compactCats.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => navigate({ page: 'shop', category: CATEGORY_FILTER_MAP[cat.name] })}
                className="group p-3.5 rounded-2xl bg-white border border-[#E2E4E0] hover:border-[#C9CCC6] transition-all flex flex-col justify-between text-left cursor-pointer"
              >
                <div className="w-full aspect-[4/3] rounded-xl overflow-hidden mb-3 bg-[#EFEFEA]">
                  <DeviceVisual
                    imageUrl={cat.imageUrl}
                    alt={cat.imageAlt}
                    className="w-full h-full transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div>
                  <h3 className="font-display text-sm font-semibold text-[#111315] truncate">
                    {cat.name}
                  </h3>
                  <p className="text-[11px] font-mono-tech text-[#5C636A] mt-0.5">
                    From {formatPrice(cat.startingInr)}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </Reveal>
      </section>
    </>
  );
};
