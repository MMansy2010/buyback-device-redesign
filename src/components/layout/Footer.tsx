import React, { useEffect, useState } from 'react';
import { ArrowRight, X, ExternalLink } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export const Footer: React.FC = () => {
  const { currency, showToast, navigate } = useStore();
  const [email, setEmail] = useState('');
  const [creditsOpen, setCreditsOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && creditsOpen) setCreditsOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [creditsOpen]);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    showToast('Demo newsletter signup recorded for ' + email.trim());
    setEmail('');
  };

  return (
    <footer className="bg-[#0E1111] text-[#F7F7F5] border-t border-[#262B2D]">
      <div className="max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#262B2D]">
          {/* Brand & Newsletter */}
          <div className="lg:col-span-4 space-y-4">
            <button
              type="button"
              onClick={() => navigate({ page: 'home' })}
              className="inline-flex items-center cursor-pointer"
              aria-label="Buyback Device Home"
            >
              <img
                src="/images/buyback-logo.png"
                alt="Buyback Device"
                className="h-11 w-auto object-contain"
              />
            </button>
            <p className="text-xs text-[#9CA3AF] leading-relaxed max-w-sm">
              Certified pre-owned smartphones, laptops, and electronics backed by unit-level battery telemetry and a 32-point lab inspection.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2 max-w-sm pt-1">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Drops & flash deals email"
                className="flex-1 min-w-0 h-10 px-3.5 rounded-xl bg-[#171B1C] border border-[#262B2D] text-xs text-[#F7F7F5] placeholder:text-[#848B92] focus:outline-none focus:border-[#10B981]"
              />
              <button
                type="submit"
                className="h-10 px-4 rounded-xl bg-[#0F766E] hover:bg-[#10B981] hover:text-[#0E1111] text-white text-xs font-medium transition-colors inline-flex items-center gap-1 cursor-pointer"
              >
                <span>Join</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>

          {/* Columns */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#9CA3AF]">
              Shop
            </h3>
            <ul className="space-y-2 text-xs text-[#D1D5DB]">
              <li><button type="button" onClick={() => navigate({ page: 'shop' })} className="hover:text-[#10B981] transition-colors cursor-pointer">All Certified Tech</button></li>
              <li><button type="button" onClick={() => navigate({ page: 'shop', category: 'Smartphones' })} className="hover:text-[#10B981] transition-colors cursor-pointer">Smartphones</button></li>
              <li><button type="button" onClick={() => navigate({ page: 'shop', category: 'Laptops' })} className="hover:text-[#10B981] transition-colors cursor-pointer">Laptops &amp; MacBooks</button></li>
              <li><button type="button" onClick={() => navigate({ page: 'home', sectionId: 'deals' })} className="hover:text-[#10B981] transition-colors cursor-pointer">Exclusive Deals</button></li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#9CA3AF]">
              Trust &amp; Lab
            </h3>
            <ul className="space-y-2 text-xs text-[#D1D5DB]">
              <li><button type="button" onClick={() => navigate({ page: 'home', sectionId: 'inspection' })} className="hover:text-[#10B981] transition-colors cursor-pointer">32-Point Inspection</button></li>
              <li><button type="button" onClick={() => navigate({ page: 'home', sectionId: 'assurance' })} className="hover:text-[#10B981] transition-colors cursor-pointer">Battery Assurance</button></li>
              <li><button type="button" onClick={() => navigate({ page: 'home', sectionId: 'assurance' })} className="hover:text-[#10B981] transition-colors cursor-pointer">Warranty Protection</button></li>
              <li><button type="button" onClick={() => navigate({ page: 'home', sectionId: 'sustainability' })} className="hover:text-[#10B981] transition-colors cursor-pointer">Sustainability</button></li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#9CA3AF]">
              Trade-In
            </h3>
            <ul className="space-y-2 text-xs text-[#D1D5DB]">
              <li><button type="button" onClick={() => navigate({ page: 'home', sectionId: 'sell-device' })} className="hover:text-[#10B981] transition-colors cursor-pointer">Sell Your Device</button></li>
              <li><button type="button" onClick={() => navigate({ page: 'home', sectionId: 'testimonials' })} className="hover:text-[#10B981] transition-colors cursor-pointer">Customer Stories</button></li>
              <li><button type="button" onClick={() => navigate({ page: 'home', sectionId: 'faq' })} className="hover:text-[#10B981] transition-colors cursor-pointer">FAQs</button></li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#9CA3AF]">
              Operations
            </h3>
            <p className="text-xs text-[#9CA3AF] leading-relaxed">
              SUPERTECH · Thiruvallur, Tamil Nadu, India
              <br />
              Display Currency: <span className="font-mono-tech text-[#F7F7F5]">{currency}</span>
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[11px] text-[#848B92]">
          <p>
            © 2026 Buyback Device Redesign Concept. All product listings, pricing, reviews, and estimates shown are illustrative demo data.
          </p>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => setCreditsOpen(true)}
              className="text-[#D1D5DB] hover:text-[#10B981] underline underline-offset-4 transition-colors cursor-pointer"
            >
              Credits &amp; Attributions
            </button>
            <span className="font-mono-tech text-[#10B981]">Illustrative Demo Storefront</span>
          </div>
        </div>
      </div>

      {/* Discreet Credits & Attributions Modal */}
      {creditsOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Credits and Attributions"
        >
          <div
            className="fixed inset-0 bg-[#0E1111]/75 backdrop-blur-xs"
            onClick={() => setCreditsOpen(false)}
          />
          <div className="relative w-full max-w-lg rounded-2xl bg-[#171B1C] text-[#F7F7F5] border border-[#262B2D] p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-semibold">Credits &amp; Attributions</h2>
              <button
                type="button"
                onClick={() => setCreditsOpen(false)}
                className="w-8 h-8 rounded-lg bg-[#0E1111] border border-[#262B2D] flex items-center justify-center text-[#F7F7F5] cursor-pointer"
                aria-label="Close credits"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 rounded-xl bg-[#0E1111] border border-[#262B2D] space-y-2 text-xs">
              <div className="font-semibold text-[#10B981]">Interactive 3D Model</div>
              <p className="text-[#D1D5DB] leading-relaxed">
                &ldquo;IPhone 15 Pro&rdquo; by{' '}
                <a
                  href="https://sketchfab.com/jnanbr07"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white underline hover:text-[#10B981] inline-flex items-center gap-1"
                >
                  Sketcher
                  <ExternalLink className="w-3 h-3" />
                </a>
                , used under{' '}
                <a
                  href="https://creativecommons.org/licenses/by/4.0/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white underline hover:text-[#10B981]"
                >
                  CC BY 4.0
                </a>
                .
              </p>
              <a
                href="https://sketchfab.com/3d-models/iphone-15-pro-9e045e469d514fea9dda2ccd161f5fa3"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] font-mono-tech text-[#9CA3AF] hover:text-[#10B981] break-all"
              >
                sketchfab.com/3d-models/iphone-15-pro-9e045e469d514fea9dda2ccd161f5fa3
                <ExternalLink className="w-3 h-3 shrink-0" />
              </a>
            </div>

            <div className="p-4 rounded-xl bg-[#0E1111] border border-[#262B2D] space-y-1.5 text-xs">
              <div className="font-semibold text-[#10B981]">Photography &amp; Visual Assets</div>
              <p className="text-[#9CA3AF] leading-relaxed">
                Hardware and lab photography sourced under the Unsplash License and Wikimedia Commons (CC BY-SA 4.0 / CC BY 2.0), alongside user-provided studio product imagery. See <code className="font-mono-tech text-[#D1D5DB]">ASSET_ATTRIBUTIONS.md</code> in the repository for the full asset table.
              </p>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
