import React, { useState, useEffect, useRef } from 'react';
import { Search, X, ArrowRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { ILLUSTRATIVE_PRODUCTS } from '../../data/catalog';
import { DeviceVisual } from '../ui/DeviceVisual';

export const SearchModal: React.FC = () => {
  const { isSearchOpen, setSearchOpen, formatPrice, navigate, addToCart } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const closeModal = () => {
    setQuery('');
    setSearchOpen(false);
  };

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isSearchOpen) {
        setQuery('');
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isSearchOpen, setSearchOpen]);

  if (!isSearchOpen) return null;

  const q = query.trim().toLowerCase();
  const results = ILLUSTRATIVE_PRODUCTS.filter(
    (p) =>
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.grade.toLowerCase().includes(q)
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 md:pt-24 px-4">
      <div
        className="fixed inset-0 bg-[#0E1111]/60 backdrop-blur-xs"
        onClick={closeModal}
      />
      <div className="relative w-full max-w-2xl bg-white rounded-2xl border border-[#E2E4E0] shadow-2xl overflow-hidden">
        <div className="flex items-center gap-3 px-4 h-14 border-b border-[#E2E4E0]">
          <Search className="w-4 h-4 text-[#5C636A] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search iPhone 15 Pro, MacBook, Galaxy, Pristine..."
            className="flex-1 bg-transparent text-sm text-[#111315] placeholder:text-[#848B92] focus:outline-none"
          />
          <button
            type="button"
            onClick={closeModal}
            className="p-1.5 rounded-lg text-[#5C636A] hover:bg-[#F7F7F5] cursor-pointer"
            aria-label="Close search"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-3">
          <div className="flex items-center justify-between px-2 py-1.5 text-[11px] text-[#5C636A]">
            <span>{q ? `Matching devices (${results.length})` : 'Popular certified devices'}</span>
            <span className="font-mono-tech text-[10px] text-[#0F766E]">Illustrative Demo Catalog</span>
          </div>

          {results.length === 0 ? (
            <div className="py-10 text-center text-sm text-[#5C636A]">
              No demo units match &ldquo;{query}&rdquo;. Try &ldquo;Apple&rdquo;, &ldquo;Samsung&rdquo;, or &ldquo;Sony&rdquo;.
            </div>
          ) : (
            <div className="space-y-1 mt-1">
              {results.map((product) => (
                <div
                  key={product.id}
                  className="flex items-center justify-between gap-3 p-2.5 rounded-xl hover:bg-[#F7F7F5] transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      navigate({ page: 'product', slug: product.slug });
                    }}
                    className="flex items-center gap-3 text-left flex-1 min-w-0 cursor-pointer"
                  >
                    <div className="w-12 h-12 rounded-lg bg-[#EFEFEA] overflow-hidden shrink-0">
                      <DeviceVisual
                        imageUrl={product.imageUrl}
                        alt={product.imageAlt}
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-[#111315] truncate">
                        {product.name} · {product.storage}
                      </div>
                      <div className="text-xs text-[#5C636A] flex items-center gap-2">
                        <span>{product.grade}</span>
                        <span>·</span>
                        <span className="font-mono-tech text-[#0F766E]">
                          {product.batteryHealth}% Battery
                        </span>
                      </div>
                    </div>
                  </button>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-sm font-semibold font-mono-tech text-[#111315]">
                      {formatPrice(product.priceInr)}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        addToCart(product);
                        setSearchOpen(false);
                      }}
                      className="p-2 rounded-lg bg-[#111315] text-white hover:bg-[#0F766E] transition-colors cursor-pointer"
                      aria-label={`Add ${product.name} to bag`}
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
