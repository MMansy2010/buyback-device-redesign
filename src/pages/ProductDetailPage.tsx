import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  BatteryCharging,
  Check,
  CheckCircle2,
  MapPin,
  Package,
  Plus,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';
import { ILLUSTRATIVE_PRODUCTS } from '../data/catalog';
import { INSPECTION_GROUPS } from '../data/homepageData';
import type { CosmeticGrade, Product } from '../types/store';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ui/ProductCard';

interface ProductDetailPageProps {
  slug: string;
}

const GRADE_OPTIONS: { grade: CosmeticGrade; priceMult: number; batDelta: number; note: string }[] = [
  { grade: 'Pristine', priceMult: 1.0, batDelta: 0, note: 'Zero visible wear at arm’s length' },
  { grade: 'Excellent', priceMult: 0.92, batDelta: -2, note: '1–2 faint micro-marks on frame only' },
  { grade: 'Good', priceMult: 0.84, batDelta: -5, note: 'Light cosmetic signs, 100% tested screen' },
];

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ slug }) => {
  const { formatPrice, addToCart, navigate, showToast } = useStore();

  const product: Product = useMemo(
    () => ILLUSTRATIVE_PRODUCTS.find((p) => p.slug === slug) || ILLUSTRATIVE_PRODUCTS[0],
    [slug]
  );

  const gallery = useMemo(
    () =>
      product.gallery && product.gallery.length > 0
        ? product.gallery
        : [
            { url: product.imageUrl, alt: product.imageAlt, label: 'Primary View' },
            {
              url: 'https://images.unsplash.com/photo-1652084824351-28f85a2f680d?auto=format&fit=crop&w=1000&q=80',
              alt: '32-Point hardware diagnostics bench',
              label: '32-Point Lab Check',
            },
            {
              url: 'https://images.unsplash.com/photo-1751887687766-c18728bc238a?auto=format&fit=crop&w=1000&q=80',
              alt: 'Micro-component circuit board inspection',
              label: 'Board Telemetry',
            },
          ],
    [product]
  );

  const storageChoices = useMemo(() => {
    if (product.deviceType === 'smartphone' || product.deviceType === 'tablet') {
      return ['128 GB', '256 GB', '512 GB'];
    }
    if (product.deviceType === 'laptop') {
      return ['256 GB', '512 GB', '1 TB'];
    }
    return [product.storage];
  }, [product]);

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedGrade, setSelectedGrade] = useState<CosmeticGrade>(product.grade);
  const [selectedStorage, setSelectedStorage] = useState<string>(product.storage);
  const [pinInput, setPinInput] = useState('');
  const [pinResult, setPinResult] = useState<{
    pin: string;
    eta: string;
    cod: boolean;
  } | null>(null);
  const [activeInspectTab, setActiveInspectTab] = useState(INSPECTION_GROUPS[0].id);

  // Compute dynamic variant pricing
  const baseGradeMult = GRADE_OPTIONS.find((g) => g.grade === product.grade)?.priceMult ?? 1;
  const targetGradeObj = GRADE_OPTIONS.find((g) => g.grade === selectedGrade) ?? GRADE_OPTIONS[0];
  const storageIndexDiff = Math.max(0, storageChoices.indexOf(selectedStorage)) - Math.max(0, storageChoices.indexOf(product.storage));
  const storageFactor = 1 + storageIndexDiff * 0.09;

  const activePriceInr = Math.round((product.priceInr / baseGradeMult) * targetGradeObj.priceMult * storageFactor);
  const activeMsrpInr = Math.round(product.msrpInr * storageFactor);
  const savingsPct = Math.round(((activeMsrpInr - activePriceInr) / activeMsrpInr) * 100);
  const activeBattery = Math.min(99, Math.max(85, product.batteryHealth + targetGradeObj.batDelta));
  const monthlyEmiInr = Math.round(activePriceInr / 12);

  const configuredProduct: Product = {
    ...product,
    id: `${product.id}-${selectedGrade}-${selectedStorage}`,
    grade: selectedGrade,
    storage: selectedStorage,
    priceInr: activePriceInr,
    msrpInr: activeMsrpInr,
    batteryHealth: activeBattery,
  };

  const relatedProducts = useMemo(
    () => ILLUSTRATIVE_PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4),
    [product.id]
  );

  const handlePinCheck = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = pinInput.trim();
    if (!/^\d{6}$/.test(cleaned)) {
      showToast('Enter a valid 6-digit PIN code (e.g. 602024 or 560001)');
      return;
    }
    const isMetro = ['1', '4', '5', '6'].includes(cleaned[0]);
    setPinResult({
      pin: cleaned,
      eta: isMetro ? '1–2 Business Days (Express Insured)' : '3–4 Business Days (Tracked Air)',
      cod: isMetro,
    });
  };

  const specs = product.specs ?? [
    { label: 'Model', value: product.name },
    { label: 'Storage', value: selectedStorage },
    { label: 'Finish', value: product.colorName },
    { label: 'Network / Lock', value: product.unlockStatus },
    { label: 'Warranty', value: `${product.warrantyMonths} Months Buyback Device Cover` },
  ];

  const boxContents = product.boxContents ?? [
    `Certified ${product.name} (${selectedStorage})`,
    'Braided Charging Cable',
    'Printed 32-Point Inspection Certificate',
    'Warranty & Return Guide',
  ];

  const currentInspectGroup =
    INSPECTION_GROUPS.find((g) => g.id === activeInspectTab) || INSPECTION_GROUPS[0];

  return (
    <div className="bg-[#F7F7F5] min-h-screen pb-24 lg:pb-16">
      {/* Breadcrumb Bar */}
      <div className="bg-white border-b border-[#E2E4E0]">
        <div className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12 h-12 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 text-[#5C636A] truncate">
            <button
              type="button"
              onClick={() => navigate({ page: 'home' })}
              className="hover:text-[#111315] cursor-pointer"
            >
              Home
            </button>
            <span>/</span>
            <button
              type="button"
              onClick={() => navigate({ page: 'shop', category: product.category })}
              className="hover:text-[#111315] cursor-pointer"
            >
              {product.category}
            </button>
            <span>/</span>
            <span className="text-[#111315] font-medium truncate">{product.name}</span>
          </div>

          <button
            type="button"
            onClick={() => navigate({ page: 'shop' })}
            className="inline-flex items-center gap-1 text-[#0F766E] font-medium hover:underline shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            All Devices
          </button>
        </div>
      </div>

      {/* Main PDP Hero Split */}
      <div className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12 pt-8 md:pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Multi-Angle Photography Gallery */}
          <div className="lg:col-span-7 space-y-3 lg:sticky lg:top-28">
            <div className="relative aspect-[4/3] rounded-2xl bg-white border border-[#E2E4E0] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img
                  key={gallery[activeImageIdx]?.url || product.imageUrl}
                  src={gallery[activeImageIdx]?.url || product.imageUrl}
                  alt={gallery[activeImageIdx]?.alt || product.imageAlt}
                  initial={{ opacity: 0.4, scale: 0.99 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.4 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className={`w-full h-full object-center ${
                    (gallery[activeImageIdx]?.url || product.imageUrl).endsWith('.png')
                      ? 'object-contain bg-white p-6'
                      : 'object-cover'
                  }`}
                />
              </AnimatePresence>
              <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#0E1111]/85 text-[#F7F7F5] text-[11px] font-mono-tech backdrop-blur-sm">
                <Sparkles className="w-3 h-3 text-[#10B981]" />
                {gallery[activeImageIdx]?.label || 'Studio View'} · Illustrative Demo
              </div>
            </div>

            {/* Thumbnail Strip */}
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
              {gallery.map((img, idx) => (
                <button
                  key={img.url + idx}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  className={`relative aspect-[4/3] rounded-xl overflow-hidden border-2 transition-all cursor-pointer bg-white ${
                    activeImageIdx === idx
                      ? 'border-[#0F766E] ring-2 ring-[#0F766E]/20'
                      : 'border-[#E2E4E0] opacity-75 hover:opacity-100'
                  }`}
                >
                  <img src={img.url} alt={img.alt} className="w-full h-full object-cover" />
                  <span className="absolute bottom-1.5 left-1.5 right-1.5 px-1.5 py-0.5 rounded bg-black/65 text-[9px] text-white truncate text-center">
                    {img.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Right: Configuration, Telemetry & Conversion */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-md bg-[#ECFDF5] text-[#0F766E] text-[11px] font-mono-tech font-semibold">
                  Save {savingsPct}% vs. New
                </span>
                <span className="px-2.5 py-0.5 rounded-md bg-white border border-[#E2E4E0] text-[#5C636A] text-[11px]">
                  {product.unlockStatus}
                </span>
                <span className="px-2.5 py-0.5 rounded-md bg-white border border-[#E2E4E0] text-[#5C636A] text-[10px] font-mono-tech">
                  Demo Unit
                </span>
              </div>

              <h1 className="mt-3 font-display text-3xl md:text-4xl font-semibold tracking-[-0.025em] text-[#111315]">
                {product.name}
              </h1>
              <p className="text-sm text-[#5C636A] mt-1">
                {product.brand} · {selectedStorage} · {product.colorName}
              </p>
            </div>

            {/* Pricing & EMI */}
            <div className="p-5 rounded-2xl bg-white border border-[#E2E4E0] space-y-2">
              <div className="flex items-baseline gap-3">
                <span className="font-mono-tech text-3xl font-semibold text-[#111315]">
                  {formatPrice(activePriceInr)}
                </span>
                <span className="font-mono-tech text-sm text-[#848B92] line-through">
                  {formatPrice(activeMsrpInr)}
                </span>
              </div>
              <p className="text-xs text-[#5C636A]">
                Illustrative EMI from{' '}
                <span className="font-mono-tech font-semibold text-[#111315]">
                  {formatPrice(monthlyEmiInr)}/mo
                </span>{' '}
                (12-mo demo estimate) · Inclusive of applicable taxes
              </p>
            </div>

            {/* Storage Selector */}
            <div>
              <span className="block text-[11px] font-semibold uppercase tracking-[0.06em] text-[#5C636A] mb-2">
                Storage Capacity
              </span>
              <div className="grid grid-cols-3 gap-2">
                {storageChoices.map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setSelectedStorage(st)}
                    className={`py-2.5 px-3 rounded-xl text-xs font-mono-tech font-medium border transition-colors cursor-pointer ${
                      selectedStorage === st
                        ? 'bg-[#111315] border-[#111315] text-white'
                        : 'bg-white border-[#E2E4E0] text-[#111315] hover:border-[#C9CCC6]'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            {/* Cosmetic Grade Selector */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#5C636A]">
                  Cosmetic Condition
                </span>
                <span className="text-[11px] text-[#0F766E] font-medium">
                  {targetGradeObj.note}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {GRADE_OPTIONS.map((opt) => (
                  <button
                    key={opt.grade}
                    type="button"
                    onClick={() => setSelectedGrade(opt.grade)}
                    className={`py-2.5 px-3 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                      selectedGrade === opt.grade
                        ? 'bg-[#0F766E] border-[#0F766E] text-white'
                        : 'bg-white border-[#E2E4E0] text-[#111315] hover:border-[#C9CCC6]'
                    }`}
                  >
                    {opt.grade}
                  </button>
                ))}
              </div>
            </div>

            {/* Unit Battery Health & Inspection Telemetry */}
            <div className="p-4 rounded-2xl bg-white border border-[#E2E4E0] space-y-3">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#111315]">
                  <BatteryCharging className="w-4 h-4 text-[#0F766E]" />
                  Unit Battery Telemetry
                </span>
                <span className="font-mono-tech text-xs font-semibold text-[#0F766E]">
                  {activeBattery}% Capacity · {product.cycleCount ?? 58} Cycles
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-[#EFEFEA] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#0F766E] transition-all duration-300"
                  style={{ width: `${activeBattery}%` }}
                />
              </div>
              <p className="text-[11px] text-[#5C636A]">
                Passes all 32 hardware diagnostics including thermal stability and fast-charge IC handshake.
              </p>
            </div>

            {/* Primary CTAs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => addToCart(configuredProduct)}
                className="inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-[#111315] hover:bg-[#0F766E] text-white text-sm font-medium transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Add to Bag
              </button>
              <button
                type="button"
                onClick={() => {
                  addToCart(configuredProduct);
                  showToast('Ready for simulated demo checkout in Bag');
                }}
                className="inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-[#0F766E] hover:bg-[#0D645D] text-white text-sm font-medium transition-colors cursor-pointer"
              >
                <Zap className="w-4 h-4" />
                Buy Now (Demo)
              </button>
            </div>

            {/* Delivery / PIN Checker */}
            <div className="p-4 rounded-2xl bg-white border border-[#E2E4E0] space-y-3">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#111315]">
                  <MapPin className="w-4 h-4 text-[#0F766E]" />
                  Delivery Availability
                </span>
                <span className="text-[10px] font-mono-tech text-[#848B92]">
                  Simulated Demo Check
                </span>
              </div>
              <form onSubmit={handlePinCheck} className="flex gap-2">
                <input
                  type="text"
                  maxLength={6}
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value.replace(/\D/g, ''))}
                  placeholder="Enter 6-digit PIN (e.g. 602024)"
                  className="flex-1 min-w-0 h-10 px-3 rounded-xl bg-[#F7F7F5] border border-[#E2E4E0] text-xs font-mono-tech text-[#111315] placeholder:text-[#848B92] focus:outline-none focus:border-[#0F766E]"
                />
                <button
                  type="submit"
                  className="h-10 px-4 rounded-xl bg-[#111315] text-white text-xs font-medium hover:bg-[#0F766E] transition-colors cursor-pointer"
                >
                  Check
                </button>
              </form>
              {pinResult && (
                <div className="p-2.5 rounded-xl bg-[#ECFDF5] text-[#0F766E] text-xs space-y-0.5">
                  <div className="font-semibold">
                    PIN {pinResult.pin} · {pinResult.eta}
                  </div>
                  <div className="text-[11px]">
                    {pinResult.cod
                      ? 'Eligible for Cash on Delivery & Free Insured Shipping (Demo)'
                      : 'Free Insured Prepaid Shipping Available (Demo)'}
                  </div>
                </div>
              )}
            </div>

            {/* Warranty & Return Strip */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl bg-white border border-[#E2E4E0] flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-semibold text-[#111315]">
                    {product.warrantyMonths}-Month Warranty
                  </div>
                  <div className="text-[11px] text-[#5C636A]">Hardware &amp; battery cover</div>
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-white border border-[#E2E4E0] flex items-start gap-2.5">
                <RotateCcw className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-semibold text-[#111315]">7-Day Returns</div>
                  <div className="text-[11px] text-[#5C636A]">In delivered condition</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Lower Section: Specs, What's in the Box & 32-Point Unit Report */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Technical Specifications & Box Contents */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-2xl bg-white border border-[#E2E4E0]">
              <h2 className="font-display text-lg font-semibold text-[#111315] mb-4">
                Technical Specifications
              </h2>
              <dl className="divide-y divide-[#E2E4E0]">
                {specs.map((row) => (
                  <div key={row.label} className="py-2.5 flex items-center justify-between gap-4 text-xs">
                    <dt className="text-[#5C636A]">{row.label}</dt>
                    <dd className="font-medium text-[#111315] text-right">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-[#E2E4E0]">
              <div className="flex items-center gap-2 mb-3">
                <Package className="w-4 h-4 text-[#0F766E]" />
                <h2 className="font-display text-lg font-semibold text-[#111315]">
                  What&rsquo;s in the Box
                </h2>
              </div>
              <ul className="space-y-2">
                {boxContents.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-xs text-[#111315]">
                    <Check className="w-3.5 h-3.5 text-[#0F766E] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Unit-Specific 32-Point Report + Illustrative Reviews */}
          <div className="lg:col-span-7 space-y-6">
            <div className="p-6 rounded-2xl bg-[#0E1111] text-[#F7F7F5] border border-[#262B2D]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                <div>
                  <span className="text-[10px] font-mono-tech uppercase text-[#10B981]">
                    Unit Diagnostic Log · 32/32 Passed
                  </span>
                  <h2 className="font-display text-lg font-semibold">
                    32-Point Inspection Report
                  </h2>
                </div>
                <span className="text-[11px] font-mono-tech text-[#9CA3AF]">
                  Demo Certificate
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5 mb-4">
                {INSPECTION_GROUPS.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setActiveInspectTab(g.id)}
                    className={`px-3 py-1.5 rounded-lg text-[11px] font-medium cursor-pointer ${
                      activeInspectTab === g.id
                        ? 'bg-[#0F766E] text-white'
                        : 'bg-[#171B1C] text-[#9CA3AF] hover:text-white'
                    }`}
                  >
                    {g.label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {currentInspectGroup.points.map((pt) => (
                  <div
                    key={pt.code}
                    className="p-3 rounded-xl bg-[#171B1C] border border-[#262B2D] flex items-center justify-between gap-2"
                  >
                    <div>
                      <div className="text-xs font-medium text-[#F7F7F5]">{pt.name}</div>
                      <div className="text-[10px] text-[#9CA3AF]">{pt.detail}</div>
                    </div>
                    <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
                  </div>
                ))}
              </div>
            </div>

            {/* Illustrative Unit Reviews */}
            <div className="p-6 rounded-2xl bg-white border border-[#E2E4E0] space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-semibold text-[#111315]">
                  Buyer Feedback
                </h2>
                <span className="text-[10px] font-mono-tech text-[#848B92]">
                  Illustrative Demo Reviews
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    author: 'Siddharth R.',
                    grade: 'Pristine Grade',
                    text: 'Battery telemetry matched the listing at 96%. Packaging was sealed and the 32-point sheet was inside.',
                  },
                  {
                    author: 'Meera K.',
                    grade: 'Excellent Grade',
                    text: 'Saved over 35% vs retail. Zero screen scratches and Face ID / cameras work like day one.',
                  },
                ].map((rev) => (
                  <div key={rev.author} className="p-4 rounded-xl bg-[#F7F7F5] border border-[#E2E4E0]">
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="font-semibold text-[#111315]">{rev.author}</span>
                      <span className="font-mono-tech text-[10px] text-[#0F766E]">{rev.grade}</span>
                    </div>
                    <p className="text-xs text-[#5C636A] leading-relaxed">&ldquo;{rev.text}&rdquo;</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-16 pt-10 border-t border-[#E2E4E0]">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display text-2xl font-semibold text-[#111315]">
              More Certified Hardware
            </h2>
            <button
              type="button"
              onClick={() => navigate({ page: 'shop' })}
              className="text-xs font-medium text-[#0F766E] hover:underline cursor-pointer"
            >
              View All Devices
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Sticky Bottom Add-to-Bag Bar */}
      <div className="fixed bottom-0 inset-x-0 z-30 lg:hidden bg-white/95 backdrop-blur-md border-t border-[#E2E4E0] px-4 py-3 flex items-center justify-between gap-3">
        <div>
          <div className="font-mono-tech text-base font-semibold text-[#111315]">
            {formatPrice(activePriceInr)}
          </div>
          <div className="text-[10px] text-[#0F766E] font-mono-tech">
            {selectedGrade} · {activeBattery}% Bat
          </div>
        </div>
        <button
          type="button"
          onClick={() => addToCart(configuredProduct)}
          className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#0F766E] text-white text-xs font-semibold cursor-pointer"
        >
          Add to Bag
        </button>
      </div>
    </div>
  );
};
