import React, { Component, Suspense, lazy, useEffect, useState } from 'react';
import { ArrowRight, BatteryCharging, Cpu, ShieldCheck, Sparkles, Rotate3d, Camera, Loader2 } from 'lucide-react';
import type { HotspotId, PhoneFinish } from '../three/PhoneShowcase3D';
import { useStore } from '../../context/StoreContext';

const LazyPhoneShowcase3D = lazy(() => import('../three/PhoneShowcase3D'));

const FINISHES: PhoneFinish[] = [
  { id: 'natural', name: 'Natural Studio', hex: '#A39E93', accent: '#E5E7EB' },
  { id: 'obsidian', name: 'Obsidian Key', hex: '#26292D', accent: '#93C5FD' },
  { id: 'emerald', name: 'Emerald Rim', hex: '#284540', accent: '#10B981' },
];

const HOTSPOTS: {
  id: HotspotId;
  label: string;
  metric: string;
  detail: string;
}[] = [
  {
    id: 'display',
    label: 'OLED Display',
    metric: '120Hz · Zero Burn-In',
    detail: 'Colorimetry, True Tone, and 10-point touch matrix verified.',
  },
  {
    id: 'battery',
    label: 'Battery Core',
    metric: '96% Measured Health',
    detail: 'Direct IC cycle readout + 20-min thermal load stability pass.',
  },
  {
    id: 'chassis',
    label: 'Titanium Chassis',
    metric: 'Pristine Grade · 32/32',
    detail: 'Ultrasonically sanitized frame, ports, and sapphire camera rings.',
  },
];

class WebGLErrorBoundary extends Component<
  { fallback: (errorMessage: string | null) => React.ReactNode; children: React.ReactNode },
  { hasError: boolean; errorMessage: string | null }
> {
  constructor(props: {
    fallback: (errorMessage: string | null) => React.ReactNode;
    children: React.ReactNode;
  }) {
    super(props);
    this.state = { hasError: false, errorMessage: null };
  }
  static getDerivedStateFromError(error: Error) {
    return { hasError: true, errorMessage: error?.message || 'WebGL initialization failed' };
  }
  render() {
    if (this.state.hasError) return this.props.fallback(this.state.errorMessage);
    return this.props.children;
  }
}

interface WebGLCheckResult {
  supported: boolean;
  reason: string | null;
}

function detectWebGLSupport(): WebGLCheckResult {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return { supported: false, reason: 'Server-side or non-DOM environment' };
  }
  if (!window.WebGLRenderingContext) {
    return { supported: false, reason: 'Browser does not expose WebGLRenderingContext' };
  }
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext('webgl', { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext('experimental-webgl');
    if (!gl) {
      return {
        supported: false,
        reason: 'WebGL context blocked or hardware acceleration disabled in browser',
      };
    }
    return { supported: true, reason: null };
  } catch (err) {
    return {
      supported: false,
      reason: err instanceof Error ? err.message : 'WebGL capability check threw an error',
    };
  }
}

const Hero3DLoadingState: React.FC<{ finish: PhoneFinish }> = ({ finish }) => (
  <div className="relative w-full h-full flex flex-col items-center justify-center bg-[#070909] text-[#F7F7F5] p-6">
    <div className="w-12 h-12 rounded-2xl bg-[#171B1C] border border-[#262B2D] flex items-center justify-center mb-3">
      <Loader2 className="w-5 h-5 text-[#10B981] animate-spin" />
    </div>
    <p className="text-xs font-medium text-[#F7F7F5]">Loading iPhone 15 Pro 3D Model…</p>
    <p className="text-[11px] font-mono-tech text-[#9CA3AF] mt-1">9.9 MB GLB · {finish.name}</p>
  </div>
);

const HeroFallback2D: React.FC<{ finish: PhoneFinish; errorReason?: string | null }> = ({
  finish,
  errorReason = null,
}) => (
  <div className="relative w-full h-full flex items-center justify-center overflow-hidden bg-black">
    <img
      src="/images/hero-iphone-pro.jpg"
      alt={`Certified flagship smartphone in ${finish.name}`}
      className="w-full h-full object-contain object-center scale-[1.02] transition-transform duration-700"
    />
    {/* Subtle emerald studio rim glow & bottom legibility scrim */}
    <div
      className="pointer-events-none absolute inset-0"
      style={{
        background:
          'radial-gradient(circle at 68% 32%, rgba(16, 185, 129, 0.14), transparent 55%)',
      }}
    />
    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
    <div className="absolute bottom-5 left-5 px-3.5 py-2.5 rounded-xl bg-[#0E1111]/85 border border-[#262B2D] backdrop-blur-md shadow-xl">
      <div className="text-xs font-mono-tech text-[#10B981]">96% BATTERY · 32/32 PASSED</div>
      <div className="text-[10px] text-[#9CA3AF] mt-0.5">
        {finish.name} · {errorReason ? `2D Fallback (${errorReason})` : 'Optical & Chassis Verified'}
      </div>
    </div>
  </div>
);

export const HeroSection: React.FC = () => {
  const { navigate } = useStore();
  const [selectedFinish, setSelectedFinish] = useState<PhoneFinish>(FINISHES[0]);
  const [activeHotspot, setActiveHotspot] = useState<HotspotId | null>(null);
  const [webglStatus] = useState<WebGLCheckResult>(() => detectWebGLSupport());
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [viewMode, setViewMode] = useState<'photo' | '3d'>('photo');

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const webglReady = webglStatus.supported;

  const activeInfo = HOTSPOTS.find((h) => h.id === activeHotspot);

  return (
    <section
      id="top"
      className="relative bg-[#0E1111] text-[#F7F7F5] overflow-hidden border-b border-[#262B2D]"
    >
      {/* Subtle studio radial glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            'radial-gradient(circle at 72% 45%, rgba(16, 185, 129, 0.14), transparent 52%)',
        }}
      />

      <div className="relative max-w-[1360px] mx-auto px-5 md:px-8 lg:px-12 py-12 md:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Editorial Copy */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#171B1C] border border-[#262B2D] text-[11px] font-medium tracking-[0.08em] uppercase text-[#10B981]">
              <Sparkles className="w-3.5 h-3.5" />
              Certified Circular Hardware
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-semibold leading-[1.05] tracking-[-0.03em] text-[#F7F7F5]">
              Flagship engineering. Verified to the core.
            </h1>

            <p className="text-base md:text-lg text-[#9CA3AF] leading-relaxed max-w-lg">
              Pre-owned smartphones, laptops, and studio tech inspected across 32 hardware checkpoints—with measured battery health and warranty protection on every unit.
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <button
                type="button"
                onClick={() => navigate({ page: 'shop' })}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#0F766E] hover:bg-[#10B981] hover:text-[#0E1111] text-white text-sm font-medium transition-colors cursor-pointer"
              >
                <span>Shop Certified Tech</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="#sell-device"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#171B1C] hover:bg-[#262B2D] border border-[#262B2D] text-[#F7F7F5] text-sm font-medium transition-colors"
              >
                Sell Your Device
              </a>
            </div>

            {/* Trust Telemetry Strip */}
            <div className="pt-4 border-t border-[#262B2D] grid grid-cols-3 gap-4">
              <div>
                <div className="flex items-center gap-1.5 text-xs font-mono-tech text-[#10B981]">
                  <Cpu className="w-3.5 h-3.5" />
                  <span>32-Point</span>
                </div>
                <p className="text-[11px] text-[#9CA3AF] mt-0.5">Lab Diagnostics</p>
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-xs font-mono-tech text-[#10B981]">
                  <BatteryCharging className="w-3.5 h-3.5" />
                  <span>≥85%</span>
                </div>
                <p className="text-[11px] text-[#9CA3AF] mt-0.5">Battery Floor</p>
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-xs font-mono-tech text-[#10B981]">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>12-Month</span>
                </div>
                <p className="text-[11px] text-[#9CA3AF] mt-0.5">Warranty Cover</p>
              </div>
            </div>
          </div>

          {/* Right 3D / Studio Smartphone Showcase */}
          <div className="lg:col-span-7 flex flex-col items-center">
            {/* Prominent Mode Bar Above Stage */}
            <div className="w-full flex flex-wrap items-center justify-between gap-3 mb-3">
              <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#171B1C] border border-[#262B2D]">
                <button
                  type="button"
                  onClick={() => setViewMode('photo')}
                  aria-pressed={viewMode === 'photo' || !webglReady}
                  className={`inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-2 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                    viewMode === 'photo' || !webglReady
                      ? 'bg-[#F7F7F5] text-[#111315] shadow-sm'
                      : 'text-[#9CA3AF] hover:text-[#F7F7F5]'
                  }`}
                >
                  <Camera className="w-3.5 h-3.5" />
                  <span>Studio Shot</span>
                </button>
                {webglReady ? (
                  <button
                    type="button"
                    onClick={() => setViewMode('3d')}
                    aria-pressed={viewMode === '3d'}
                    className={`inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      viewMode === '3d'
                        ? 'bg-[#0F766E] text-white shadow-sm ring-1 ring-[#10B981]'
                        : 'text-[#10B981] hover:bg-[#0F766E]/20'
                    }`}
                  >
                    <Rotate3d className="w-3.5 h-3.5" />
                    <span>Interactive 3D</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
                  </button>
                ) : (
                  <span
                    title={webglStatus.reason || 'WebGL unavailable'}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-[11px] text-[#FCA5A5]"
                  >
                    3D Unavailable ({webglStatus.reason})
                  </span>
                )}
              </div>

              <span className="text-[11px] text-[#9CA3AF]">
                {viewMode === '3d' && webglReady
                  ? reducedMotion
                    ? 'Reduced Motion: Drag to orbit · Animations paused'
                    : 'Drag to orbit · Move pointer to tilt · Pick finish'
                  : webglReady
                  ? 'Interactive 3D inspection available — click to rotate'
                  : 'Showing high-contrast 2D studio fallback'}
              </span>
            </div>

            <div className="relative w-full h-[340px] sm:h-[450px] lg:h-[500px] rounded-3xl bg-gradient-to-b from-[#131819] via-[#0B0E0E] to-[#070909] border border-[#262B2D] shadow-[0_32px_90px_rgba(0,0,0,0.65)] overflow-hidden">
              {/* Cinematic volumetric studio halo */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(circle at 52% 46%, rgba(16, 185, 129, 0.16) 0%, rgba(15, 118, 110, 0.06) 38%, transparent 70%)',
                }}
              />

              {/* Top-left quick status badge */}
              <div className="absolute top-4 left-4 z-10 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#0E1111]/85 border border-[#262B2D] text-[11px] text-[#9CA3AF] backdrop-blur-md">
                {viewMode === '3d' && webglReady ? (
                  <>
                    <Rotate3d className="w-3.5 h-3.5 text-[#10B981]" />
                    <span className="text-[#F7F7F5]">Live WebGL · {selectedFinish.name}</span>
                  </>
                ) : (
                  <>
                    <Camera className="w-3.5 h-3.5 text-[#10B981]" />
                    <span>Studio Shot · Default Fast Load</span>
                  </>
                )}
              </div>

              {/* Top-right finish swatches */}
              <div className="absolute top-4 right-4 z-10 flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-[#0E1111]/80 border border-[#262B2D]">
                {FINISHES.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setSelectedFinish(f)}
                    title={f.name}
                    aria-label={`Select ${f.name} finish`}
                    className={`w-4 h-4 rounded-full transition-transform cursor-pointer ${
                      selectedFinish.id === f.id
                        ? 'ring-2 ring-[#10B981] ring-offset-2 ring-offset-[#0E1111] scale-110'
                        : 'opacity-75 hover:opacity-100'
                    }`}
                    style={{ backgroundColor: f.hex }}
                  />
                ))}
              </div>

              {/* Studio Photo (Default) or Interactive 3D Canvas */}
              {viewMode === '3d' && webglReady ? (
                <WebGLErrorBoundary
                  fallback={(errMsg) => (
                    <HeroFallback2D finish={selectedFinish} errorReason={errMsg} />
                  )}
                >
                  <Suspense fallback={<Hero3DLoadingState finish={selectedFinish} />}>
                    <div className="w-full h-full relative z-0">
                      <LazyPhoneShowcase3D
                        finish={selectedFinish}
                        activeHotspot={activeHotspot}
                        reducedMotion={reducedMotion}
                      />
                    </div>
                  </Suspense>
                </WebGLErrorBoundary>
              ) : (
                <HeroFallback2D
                  finish={selectedFinish}
                  errorReason={!webglReady ? webglStatus.reason : null}
                />
              )}

              {/* Active Hotspot Floating Readout */}
              {activeInfo && (
                <div className="absolute bottom-4 left-4 right-4 sm:left-auto sm:right-4 sm:w-72 z-10 p-3.5 rounded-xl bg-[#0E1111]/90 border border-[#262B2D] backdrop-blur-md">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#F7F7F5]">{activeInfo.label}</span>
                    <span className="text-[11px] font-mono-tech text-[#10B981]">
                      {activeInfo.metric}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#9CA3AF] mt-1 leading-relaxed">
                    {activeInfo.detail}
                  </p>
                </div>
              )}
            </div>

            {/* Interactive Inspection Hotspot Pills */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              {HOTSPOTS.map((spot) => {
                const isActive = activeHotspot === spot.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveHotspot(isActive ? null : spot.id)}
                    className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#0F766E] border-[#10B981] text-white'
                        : 'bg-[#171B1C] border-[#262B2D] text-[#9CA3AF] hover:text-[#F7F7F5] hover:border-[#3E4548]'
                    }`}
                  >
                    {spot.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
