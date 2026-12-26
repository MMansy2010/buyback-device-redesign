import React, { useEffect } from 'react';
import { Search, ShoppingBag, Menu, Globe, ShieldCheck } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { CURRENCY_CONFIG } from '../../data/catalog';
import type { CurrencyCode } from '../../types/store';

export const Navbar: React.FC = () => {
  const {
    route,
    navigate,
    currency,
    setCurrency,
    cartCount,
    setCartOpen,
    setSearchOpen,
    setMobileMenuOpen,
  } = useStore();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setSearchOpen]);

  const navLinks = [
    { label: 'Shop', href: '#featured' },
    { label: 'Categories', href: '#categories' },
    { label: '32-Point Check', href: '#inspection' },
    { label: 'Deals', href: '#deals' },
    { label: 'Sell Device', href: '#sell-device' },
    { label: 'FAQ', href: '#faq' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Slim Top Utility Bar */}
      <div className="bg-[#0E1111] text-[#9CA3AF] border-b border-[#262B2D]">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12 h-8 flex items-center justify-between text-[11px]">
          <div className="flex items-center gap-2 truncate">
            <ShieldCheck className="w-3.5 h-3.5 text-[#10B981] shrink-0" />
            <span className="truncate">
              32-Point Certified Hardware · Free Insured Shipping
            </span>
            <span className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded bg-[#171B1C] border border-[#262B2D] text-[10px] text-[#10B981]">
              Illustrative Demo
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Globe className="w-3.5 h-3.5 text-[#9CA3AF]" />
            <label htmlFor="currency-select" className="sr-only">
              Select display currency
            </label>
            <select
              id="currency-select"
              value={currency}
              onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
              className="bg-transparent text-[#F7F7F5] font-medium focus:outline-none cursor-pointer"
            >
              {(Object.keys(CURRENCY_CONFIG) as CurrencyCode[]).map((code) => (
                <option key={code} value={code} className="bg-[#0E1111] text-[#F7F7F5]">
                  {CURRENCY_CONFIG[code].label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Main Sticky Header — Architectural Frosted Light Bar */}
      <div className="bg-[#F7F7F5]/95 backdrop-blur-md border-b border-[#E2E4E0]">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12 h-[70px] md:h-[78px] flex items-center justify-between gap-6">
          {/* Seamless Emerald Brand Logo */}
          <button
            type="button"
            onClick={() => navigate({ page: 'home' })}
            className="flex items-center min-w-0 shrink-0 group text-left cursor-pointer py-1"
            aria-label="Buyback Device Home"
          >
            <img
              src="/images/buyback-logo-light.png"
              alt="Buyback Device"
              className="h-10 sm:h-11 md:h-12 w-auto object-contain select-none transition-opacity group-hover:opacity-85"
            />
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary">
            <button
              type="button"
              onClick={() => navigate({ page: 'shop' })}
              className={`relative py-1 text-[13.5px] font-medium transition-colors cursor-pointer ${
                route.page === 'shop'
                  ? 'text-[#0F766E]'
                  : 'text-[#5C636A] hover:text-[#111315]'
              }`}
            >
              Shop All
              {route.page === 'shop' && (
                <span className="absolute inset-x-0 -bottom-1 h-[2px] rounded-full bg-[#0F766E]" />
              )}
            </button>
            {navLinks.slice(1).map((link) => {
              const sectionId = link.href.replace('#', '');
              return (
                <button
                  key={link.href}
                  type="button"
                  onClick={() => navigate({ page: 'home', sectionId })}
                  className="py-1 text-[13.5px] font-medium text-[#5C636A] hover:text-[#111315] transition-colors cursor-pointer"
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 md:gap-2.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center gap-2 h-9 px-3 rounded-xl bg-white border border-[#E2E4E0] text-[#5C636A] hover:text-[#111315] hover:border-[#C9CCC6] transition-colors cursor-pointer"
              aria-label="Search devices"
            >
              <Search className="w-4 h-4" />
              <span className="hidden md:inline text-xs">Search</span>
              <kbd className="hidden md:inline-block px-1.5 py-0.5 text-[10px] font-mono-tech bg-[#F7F7F5] border border-[#E2E4E0] rounded text-[#5C636A]">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => navigate({ page: 'home', sectionId: 'sell-device' })}
              className="hidden sm:inline-flex items-center h-9 px-3.5 rounded-xl border border-[#111315] text-xs font-medium text-[#111315] hover:bg-[#111315] hover:text-white transition-colors cursor-pointer"
            >
              Sell Device
            </button>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="relative inline-flex items-center justify-center gap-1.5 h-9 px-3.5 rounded-xl bg-[#111315] text-white hover:bg-[#0F766E] transition-colors cursor-pointer"
              aria-label={`Open bag (${cartCount} items)`}
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="text-xs font-semibold font-mono-tech">{cartCount}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white border border-[#E2E4E0] text-[#111315] cursor-pointer"
              aria-label="Open menu"
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
