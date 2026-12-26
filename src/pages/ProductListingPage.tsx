import React, { useEffect, useMemo, useState } from 'react';
import { SlidersHorizontal, X, RotateCcw, ArrowLeft, ChevronDown } from 'lucide-react';
import { ILLUSTRATIVE_PRODUCTS } from '../data/catalog';
import type { CosmeticGrade } from '../types/store';
import { ProductCard } from '../components/ui/ProductCard';
import { useStore } from '../context/StoreContext';

type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'newest' | 'savings' | 'battery';

interface ProductListingPageProps {
  initialCategory?: string;
}

const ALL_BRANDS = ['Apple', 'Samsung', 'Google', 'Sony', 'Dell'];
const ALL_CATEGORIES = [
  'Smartphones',
  'Laptops',
  'Tablets',
  'Smartwatches',
  'Audio & ANC',
  'Cameras',
  'Gaming Consoles',
  'Accessories',
];
const ALL_STORAGES = ['64 GB', '128 GB', '256 GB', '512 GB', '1 TB'];
const ALL_GRADES: CosmeticGrade[] = ['Pristine', 'Excellent', 'Good'];
const BATTERY_OPTIONS = [
  { label: 'Any (≥85%)', min: 85 },
  { label: '≥90% Health', min: 90 },
  { label: '≥95% Health', min: 95 },
];

export const ProductListingPage: React.FC<ProductListingPageProps> = ({ initialCategory }) => {
  const { formatPrice, navigate } = useStore();

  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    initialCategory ? [initialCategory] : []
  );
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedGrades, setSelectedGrades] = useState<CosmeticGrade[]>([]);
  const [selectedStorages, setSelectedStorages] = useState<string[]>([]);
  const [minBattery, setMinBattery] = useState<number>(85);
  const [maxPriceInr, setMaxPriceInr] = useState<number>(150000);
  const [sortBy, setSortBy] = useState<SortKey>('featured');
  const [visibleCount, setVisibleCount] = useState<number>(8);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileFiltersOpen) setMobileFiltersOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileFiltersOpen]);

  const toggleItem = <T extends string>(setList: React.Dispatch<React.SetStateAction<T[]>>, value: T) => {
    setVisibleCount(8);
    setList((prev) => (prev.includes(value) ? prev.filter((x) => x !== value) : [...prev, value]));
  };

  const resetAll = () => {
    setSelectedCategories([]);
    setSelectedBrands([]);
    setSelectedGrades([]);
    setSelectedStorages([]);
    setMinBattery(85);
    setMaxPriceInr(150000);
    setSortBy('featured');
    setVisibleCount(8);
  };

  const filteredProducts = useMemo(() => {
    const filtered = ILLUSTRATIVE_PRODUCTS.filter((p) => {
      if (selectedCategories.length > 0 && !selectedCategories.includes(p.category)) return false;
      if (selectedBrands.length > 0 && !selectedBrands.includes(p.brand)) return false;
      if (selectedGrades.length > 0 && !selectedGrades.includes(p.grade)) return false;
      if (selectedStorages.length > 0 && !selectedStorages.includes(p.storage)) return false;
      if (p.batteryHealth < minBattery) return false;
      if (p.priceInr > maxPriceInr) return false;
      return true;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'price-asc') return a.priceInr - b.priceInr;
      if (sortBy === 'price-desc') return b.priceInr - a.priceInr;
      if (sortBy === 'battery') return b.batteryHealth - a.batteryHealth;
      if (sortBy === 'savings') {
        const savA = (a.msrpInr - a.priceInr) / a.msrpInr;
        const savB = (b.msrpInr - b.priceInr) / b.msrpInr;
        return savB - savA;
      }
      if (sortBy === 'newest') return (b.isLatest ? 1 : 0) - (a.isLatest ? 1 : 0);
      return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
    });
  }, [
    selectedCategories,
    selectedBrands,
    selectedGrades,
    selectedStorages,
    minBattery,
    maxPriceInr,
    sortBy,
  ]);

  const activeFilterCount =
    selectedCategories.length +
    selectedBrands.length +
    selectedGrades.length +
    selectedStorages.length +
    (minBattery > 85 ? 1 : 0) +
    (maxPriceInr < 150000 ? 1 : 0);

  const visibleProducts = filteredProducts.slice(0, visibleCount);
  const remaining = filteredProducts.length - visibleProducts.length;

  const filterPanelContent = (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-sm font-semibold text-[#111315]">Filters</h2>
        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={resetAll}
            className="inline-flex items-center gap-1 text-xs font-medium text-[#0F766E] hover:underline cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            Reset ({activeFilterCount})
          </button>
        )}
      </div>

      {/* Category */}
      <div className="pt-4 border-t border-[#E2E4E0]">
        <h3 className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#5C636A] mb-2.5">
          Category
        </h3>
        <div className="space-y-1.5">
          {ALL_CATEGORIES.map((cat) => (
            <label key={cat} className="flex items-center gap-2.5 text-xs text-[#111315] cursor-pointer">
              <input
                type="checkbox"
                checked={selectedCategories.includes(cat)}
                onChange={() => toggleItem(setSelectedCategories, cat)}
                className="rounded border-[#C9CCC6] accent-[#0F766E] w-4 h-4 cursor-pointer"
              />
              <span>{cat}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Brand */}
      <div className="pt-4 border-t border-[#E2E4E0]">
        <h3 className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#5C636A] mb-2.5">
          Brand
        </h3>
        <div className="flex flex-wrap gap-1.5">
          {ALL_BRANDS.map((brand) => {
            const active = selectedBrands.includes(brand);
            return (
              <button
                key={brand}
                type="button"
                onClick={() => toggleItem(setSelectedBrands, brand)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#111315] border-[#111315] text-white'
                    : 'bg-white border-[#E2E4E0] text-[#5C636A] hover:text-[#111315]'
                }`}
              >
                {brand}
              </button>
            );
          })}
        </div>
      </div>

      {/* Cosmetic Grade */}
      <div className="pt-4 border-t border-[#E2E4E0]">
        <h3 className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#5C636A] mb-2.5">
          Cosmetic Grade
        </h3>
        <div className="space-y-1.5">
          {ALL_GRADES.map((grade) => (
            <label key={grade} className="flex items-center gap-2.5 text-xs text-[#111315] cursor-pointer">
              <input
                type="checkbox"
                checked={selectedGrades.includes(grade)}
                onChange={() => toggleItem(setSelectedGrades, grade)}
                className="rounded border-[#C9CCC6] accent-[#0F766E] w-4 h-4 cursor-pointer"
              />
              <span>{grade}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Storage */}
      <div className="pt-4 border-t border-[#E2E4E0]">
        <h3 className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#5C636A] mb-2.5">
          Storage Capacity
        </h3>
        <div className="flex flex-wrap gap-1.5">
          {ALL_STORAGES.map((st) => {
            const active = selectedStorages.includes(st);
            return (
              <button
                key={st}
                type="button"
                onClick={() => toggleItem(setSelectedStorages, st)}
                className={`px-2.5 py-1.5 rounded-lg text-[11px] font-mono-tech font-medium border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#0F766E] border-[#0F766E] text-white'
                    : 'bg-white border-[#E2E4E0] text-[#5C636A] hover:text-[#111315]'
                }`}
              >
                {st}
              </button>
            );
          })}
        </div>
      </div>

      {/* Battery Health */}
      <div className="pt-4 border-t border-[#E2E4E0]">
        <h3 className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#5C636A] mb-2.5">
          Minimum Battery Health
        </h3>
        <div className="space-y-1.5">
          {BATTERY_OPTIONS.map((opt) => (
            <label key={opt.min} className="flex items-center gap-2.5 text-xs text-[#111315] cursor-pointer">
              <input
                type="radio"
                name="battery-min"
                checked={minBattery === opt.min}
                onChange={() => {
                  setVisibleCount(8);
                  setMinBattery(opt.min);
                }}
                className="accent-[#0F766E] w-4 h-4 cursor-pointer"
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Max Price */}
      <div className="pt-4 border-t border-[#E2E4E0]">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#5C636A]">
            Max Price
          </h3>
          <span className="font-mono-tech text-xs font-semibold text-[#111315]">
            {formatPrice(maxPriceInr)}
          </span>
        </div>
        <input
          type="range"
          min={10000}
          max={150000}
          step={5000}
          value={maxPriceInr}
          onChange={(e) => {
            setVisibleCount(8);
            setMaxPriceInr(Number(e.target.value));
          }}
          className="w-full accent-[#0F766E] cursor-pointer"
        />
      </div>
    </div>
  );

  return (
    <div className="bg-[#F7F7F5] min-h-screen">
      {/* Page Header */}
      <div className="bg-white border-b border-[#E2E4E0]">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12 py-8 md:py-10">
          <button
            type="button"
            onClick={() => navigate({ page: 'home' })}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5C636A] hover:text-[#111315] mb-4 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Home
          </button>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#0F766E]">
                  Certified Catalog
                </span>
                <span className="px-2 py-0.5 rounded bg-[#ECFDF5] text-[10px] font-mono-tech text-[#0F766E]">
                  Illustrative Demo Inventory
                </span>
              </div>
              <h1 className="mt-2 font-display text-3xl md:text-4xl font-semibold tracking-[-0.025em] text-[#111315]">
                Refurbished Hardware Collection
              </h1>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs text-[#5C636A] font-mono-tech">
                {filteredProducts.length} unit{filteredProducts.length === 1 ? '' : 's'}
              </span>
              <div className="relative">
                <label htmlFor="plp-sort" className="sr-only">
                  Sort products
                </label>
                <select
                  id="plp-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortKey)}
                  className="appearance-none h-10 pl-3.5 pr-9 rounded-xl bg-[#F7F7F5] border border-[#E2E4E0] text-xs font-medium text-[#111315] focus:outline-none focus:border-[#0F766E] cursor-pointer"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="newest">Newest Arrivals</option>
                  <option value="savings">Biggest Savings %</option>
                  <option value="battery">Highest Battery Health</option>
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-[#5C636A] pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12 py-8 md:py-10">
        {/* Mobile Sticky Filter Trigger */}
        <div className="lg:hidden mb-5 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="flex-1 inline-flex items-center justify-center gap-2 h-11 rounded-xl bg-white border border-[#E2E4E0] text-xs font-semibold text-[#111315] cursor-pointer"
          >
            <SlidersHorizontal className="w-4 h-4 text-[#0F766E]" />
            <span>Filters {activeFilterCount > 0 ? `(${activeFilterCount})` : ''}</span>
          </button>
          {activeFilterCount > 0 && (
            <button
              type="button"
              onClick={resetAll}
              className="px-4 h-11 rounded-xl bg-white border border-[#E2E4E0] text-xs font-medium text-[#0F766E] cursor-pointer"
            >
              Reset
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block lg:col-span-3 p-5 rounded-2xl bg-white border border-[#E2E4E0] sticky top-28">
            {filterPanelContent}
          </aside>

          {/* Product Grid */}
          <div className="lg:col-span-9 space-y-6">
            {/* Active Filter Chips */}
            {activeFilterCount > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                {selectedCategories.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => toggleItem(setSelectedCategories, c)}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#E2E4E0] text-xs text-[#111315] cursor-pointer"
                  >
                    <span>{c}</span>
                    <X className="w-3 h-3 text-[#5C636A]" />
                  </button>
                ))}
                {selectedBrands.map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => toggleItem(setSelectedBrands, b)}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#E2E4E0] text-xs text-[#111315] cursor-pointer"
                  >
                    <span>{b}</span>
                    <X className="w-3 h-3 text-[#5C636A]" />
                  </button>
                ))}
                {selectedGrades.map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => toggleItem(setSelectedGrades, g)}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#E2E4E0] text-xs text-[#111315] cursor-pointer"
                  >
                    <span>Grade: {g}</span>
                    <X className="w-3 h-3 text-[#5C636A]" />
                  </button>
                ))}
              </div>
            )}

            {visibleProducts.length === 0 ? (
              <div className="p-12 rounded-2xl bg-white border border-[#E2E4E0] text-center space-y-3">
                <h2 className="font-display text-lg font-semibold text-[#111315]">
                  No units match your selected filters
                </h2>
                <p className="text-xs text-[#5C636A]">
                  Try broadening your price ceiling, storage, or cosmetic grade filters.
                </p>
                <button
                  type="button"
                  onClick={resetAll}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0F766E] text-white text-xs font-medium cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset All Filters
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                  {visibleProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>

                {/* Pagination / Load More */}
                <div className="pt-4 flex flex-col items-center gap-3">
                  <span className="text-xs font-mono-tech text-[#5C636A]">
                    Showing {visibleProducts.length} of {filteredProducts.length} certified units
                  </span>
                  {remaining > 0 && (
                    <button
                      type="button"
                      onClick={() => setVisibleCount((prev) => prev + 6)}
                      className="px-6 py-3 rounded-xl bg-[#111315] hover:bg-[#0F766E] text-white text-xs font-medium transition-colors cursor-pointer"
                    >
                      Load More Units ({remaining} remaining)
                    </button>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Filter Catalog"
        >
          <div
            className="fixed inset-0 bg-[#0E1111]/60 backdrop-blur-xs"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative ml-auto w-full max-w-sm bg-white h-full flex flex-col shadow-2xl">
            <div className="flex items-center justify-between px-5 h-14 border-b border-[#E2E4E0]">
              <span className="font-display text-sm font-semibold text-[#111315]">
                Filter Catalog
              </span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="w-8 h-8 rounded-lg bg-[#F7F7F5] flex items-center justify-center"
                aria-label="Close filters"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">{filterPanelContent}</div>
            <div className="p-4 border-t border-[#E2E4E0] bg-[#F7F7F5]">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="w-full py-3 rounded-xl bg-[#0F766E] text-white text-sm font-medium"
              >
                Show {filteredProducts.length} Results
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
