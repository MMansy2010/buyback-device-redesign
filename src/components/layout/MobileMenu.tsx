import React, { useEffect } from 'react';
import { X, ArrowRight, Globe } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { CATEGORIES, CURRENCY_CONFIG } from '../../data/catalog';
import type { CurrencyCode } from '../../types/store';

const MOBILE_CAT_MAP: Record<string, string> = {
  'Smartphones': 'Smartphones',
  'Laptops & Workstations': 'Laptops',
  'Tablets & iPads': 'Tablets',
  'Smartwatches': 'Smartwatches',
  'Audio & ANC': 'Audio & ANC',
  'Cameras': 'Cameras',
};

export const MobileMenu: React.FC = () => {
  const { isMobileMenuOpen, setMobileMenuOpen, currency, setCurrency, navigate } = useStore();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMobileMenuOpen) setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isMobileMenuOpen, setMobileMenuOpen]);

  if (!isMobileMenuOpen) return null;

  const links = [
    { label: 'Featured Flagships', sectionId: 'featured' },
    { label: 'Shop by Category', sectionId: 'categories' },
    { label: '32-Point Inspection', sectionId: 'inspection' },
    { label: 'Latest & Deals', sectionId: 'deals' },
    { label: 'Sell Your Device', sectionId: 'sell-device' },
    { label: 'FAQs', sectionId: 'faq' },
  ];

  return (
    <div className="fixed inset-0 z-50 lg:hidden flex" role="dialog" aria-modal="true" aria-label="Mobile Navigation">
      <div
        className="fixed inset-0 bg-[#0E1111]/60 backdrop-blur-xs"
        onClick={() => setMobileMenuOpen(false)}
      />
      <div className="relative ml-auto w-full max-w-sm bg-[#F7F7F5] h-full flex flex-col shadow-2xl">
        <div className="flex items-center justify-between px-5 h-[60px] border-b border-[#E2E4E0]">
          <span className="font-display font-bold text-sm tracking-tight text-[#111315]">
            MENU
          </span>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            className="w-9 h-9 rounded-xl bg-white border border-[#E2E4E0] flex items-center justify-center text-[#111315]"
            aria-label="Close menu"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-6 space-y-6">
          <nav className="space-y-1">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                navigate({ page: 'shop' });
              }}
              className="w-full flex items-center justify-between py-3 px-3 rounded-xl text-base font-medium text-[#0F766E] hover:bg-white transition-colors cursor-pointer"
            >
              <span>Shop All Certified Tech</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            {links.map((item) => (
              <button
                key={item.sectionId}
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigate({ page: 'home', sectionId: item.sectionId });
                }}
                className="w-full flex items-center justify-between py-3 px-3 rounded-xl text-base font-medium text-[#111315] hover:bg-white transition-colors cursor-pointer"
              >
                <span>{item.label}</span>
                <ArrowRight className="w-4 h-4 text-[#5C636A]" />
              </button>
            ))}
          </nav>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#5C636A] px-3 mb-2">
              Categories
            </p>
            <div className="grid grid-cols-2 gap-2">
              {CATEGORIES.slice(0, 6).map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    navigate({ page: 'shop', category: MOBILE_CAT_MAP[cat.name] });
                  }}
                  className="p-3 rounded-xl bg-white border border-[#E2E4E0] text-xs font-medium text-[#111315] text-left cursor-pointer"
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-[#E2E4E0]">
            <div className="flex items-center gap-2 text-xs font-medium text-[#5C636A] mb-2">
              <Globe className="w-3.5 h-3.5" />
              <span>Display Currency</span>
            </div>
            <div className="grid grid-cols-4 gap-1.5">
              {(Object.keys(CURRENCY_CONFIG) as CurrencyCode[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setCurrency(code)}
                  className={`py-2 rounded-lg text-xs font-mono-tech font-medium transition-colors ${
                    currency === code
                      ? 'bg-[#0F766E] text-white'
                      : 'bg-[#F7F7F5] text-[#111315]'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="p-5 border-t border-[#E2E4E0] bg-white">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              navigate({ page: 'home', sectionId: 'sell-device' });
            }}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#0F766E] text-white text-sm font-medium cursor-pointer"
          >
            Get Instant Trade-In Quote
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
