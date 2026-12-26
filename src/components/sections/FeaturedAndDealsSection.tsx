import React, { useState } from 'react';
import { ArrowRight, Sparkles, Tag } from 'lucide-react';
import { ILLUSTRATIVE_PRODUCTS } from '../../data/catalog';
import { ProductCard } from '../ui/ProductCard';
import { useStore } from '../../context/StoreContext';
import { Reveal } from '../ui/Reveal';

export const FeaturedAndDealsSection: React.FC = () => {
  const { formatPrice, navigate } = useStore();
  const [activeTab, setActiveTab] = useState<'latest' | 'deals'>('latest');

  const featuredProducts = ILLUSTRATIVE_PRODUCTS.filter((p) => p.isFeatured);
  const latestProducts = ILLUSTRATIVE_PRODUCTS.filter((p) => p.isLatest);
  const dealProducts = ILLUSTRATIVE_PRODUCTS.filter((p) => p.isDeal);
  const spotlightDeal = ILLUSTRATIVE_PRODUCTS.find((p) => p.id === 'bb-s24u-256-tg')!;

  const displayedTabProducts = activeTab === 'latest' ? latestProducts : dealProducts;

  return (
    <>
      {/* Featured Flagships */}
      <section id="featured" className="bg-white py-16 md:py-24 border-y border-[#E2E4E0]">
        <Reveal className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#0F766E]">
                Featured Flagships · Illustrative Inventory
              </span>
              <h2 className="mt-2 font-display text-3xl md:text-4xl font-semibold tracking-[-0.025em] text-[#111315]">
                Verified units ready to ship.
              </h2>
            </div>
            <p className="text-xs text-[#5C636A] max-w-sm">
              Every listing displays measured battery health, cosmetic grade, and savings compared with new retail pricing.
            </p>
          </div>

          {/* Mobile horizontal snap rail -> Desktop 4-col grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </Reveal>
      </section>

      {/* Latest Arrivals & Exclusive Deals (Paired Showcase) */}
      <section id="deals" className="bg-[#EFEFEA] py-16 md:py-24">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12 space-y-10">
          {/* Deal Spotlight Banner */}
          <div className="rounded-2xl bg-[#0E1111] text-[#F7F7F5] p-6 md:p-8 border border-[#262B2D] grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-3 h-44 lg:h-36 rounded-xl overflow-hidden bg-[#171B1C]">
              <img
                src={spotlightDeal.imageUrl}
                alt={spotlightDeal.imageAlt}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-6 space-y-2">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#171B1C] border border-[#262B2D] text-[11px] font-mono-tech text-[#10B981]">
                <Tag className="w-3 h-3" />
                EXCLUSIVE DEAL SPOTLIGHT · ILLUSTRATIVE UNIT
              </div>
              <h3 className="font-display text-2xl md:text-3xl font-semibold tracking-tight">
                {spotlightDeal.name} ({spotlightDeal.storage}) — Save 39%
              </h3>
              <p className="text-sm text-[#9CA3AF]">
                {spotlightDeal.grade} grade · {spotlightDeal.batteryHealth}% verified battery health · {spotlightDeal.warrantyMonths}-month warranty included.
              </p>
            </div>

            <div className="lg:col-span-3 flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end justify-between gap-4 shrink-0">
              <div className="text-left sm:text-right">
                <div className="text-2xl font-semibold font-mono-tech text-[#F7F7F5]">
                  {formatPrice(spotlightDeal.priceInr)}
                </div>
                <div className="text-xs text-[#848B92] line-through font-mono-tech">
                  MSRP {formatPrice(spotlightDeal.msrpInr)}
                </div>
              </div>
              <button
                type="button"
                onClick={() => navigate({ page: 'product', slug: spotlightDeal.slug })}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0F766E] hover:bg-[#10B981] hover:text-[#0E1111] text-white text-sm font-medium transition-colors cursor-pointer"
              >
                <span>Inspect Deal</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Tabbed Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl md:text-3xl font-semibold tracking-[-0.025em] text-[#111315]">
                {activeTab === 'latest' ? 'Latest Lab Arrivals' : 'Exclusive Markdowns'}
              </h2>
              <p className="text-xs md:text-sm text-[#5C636A] mt-1">
                {activeTab === 'latest'
                  ? 'Freshly certified devices from this week’s diagnostic batch.'
                  : 'Highest savings-vs-MSRP units across smartphones, wearables, and audio.'}
              </p>
            </div>

            <div className="inline-flex p-1 rounded-xl bg-white border border-[#E2E4E0] self-start">
              <button
                type="button"
                onClick={() => setActiveTab('latest')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  activeTab === 'latest'
                    ? 'bg-[#111315] text-white'
                    : 'text-[#5C636A] hover:text-[#111315]'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                Latest Arrivals
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('deals')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  activeTab === 'deals'
                    ? 'bg-[#0F766E] text-white'
                    : 'text-[#5C636A] hover:text-[#111315]'
                }`}
              >
                <Tag className="w-3.5 h-3.5" />
                Exclusive Deals
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {displayedTabProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
