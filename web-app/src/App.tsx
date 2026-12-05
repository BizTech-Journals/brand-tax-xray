import { useState } from 'react';
import { BookOpen, Sparkles, ExternalLink, RotateCcw, Calculator, ScanEye, ArrowRight } from 'lucide-react';
import {
  BRAND_CASE_STUDIES,
  BRAND_ORDER,
  BrandId,
  EconomicsLayer,
  EconomicsLayerId,
} from './data/brandEconomics';
import { AsciiXRayCanvas } from './components/AsciiXRayCanvas';
import { BrandTaxCalculator } from './components/BrandTaxCalculator';
import { CheatSheetDrawer } from './components/CheatSheetDrawer';

type MainTab = 'xray' | 'calculator';

export function App() {
  const [activeTab, setActiveTab] = useState<MainTab>('xray');
  const [selectedBrand, setSelectedBrand] = useState<BrandId>('apple');
  const [highlightedLayer, setHighlightedLayer] = useState<EconomicsLayerId | null>(null);
  const [hoveredLayer, setHoveredLayer] = useState<EconomicsLayer | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const study = BRAND_CASE_STUDIES[selectedBrand];
  const activeInspect = hoveredLayer ?? (highlightedLayer ? study.layers[highlightedLayer] : null);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#14233D] text-[#F4EBDD] flex flex-col">
      {/* Subtle radial top ambiance */}
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(245,197,66,0.12),transparent_55%)]" />

      <main className="relative z-10 mx-auto w-full min-w-0 max-w-4xl flex-1 px-3.5 py-5 sm:px-6 sm:py-8 space-y-4 sm:space-y-5">
        {/* Brand Header */}
        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-3.5 sm:gap-4 min-w-0">
          <div className="min-w-0">
            <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#F5C542]/30 bg-[#1b2d4d] px-3 py-1">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#F5C542]" />
              <span className="font-mono-code text-[10px] sm:text-[11px] font-bold tracking-widest uppercase text-[#F5C542] truncate">
                BizTech Journals | Brand Tax X-Ray
              </span>
            </div>
            <h1 className="mt-2.5 text-2xl sm:text-4xl font-black tracking-tight text-[#F4EBDD] leading-tight">
              What Are You Actually Paying For?
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-[#F4EBDD]/75 max-w-xl">
              Explore the 4-layer unit economics hidden inside iconic logos, or calculate your own product&apos;s Brand Tax and +20% pricing upside.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#F5C542] px-3.5 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-sm font-extrabold text-[#14233D] text-center leading-snug shadow-[0_8px_30px_rgba(245,197,66,0.28)] hover:bg-[#ffd15c] active:scale-[0.98] transition sm:shrink-0"
          >
            <BookOpen className="h-4 w-4 shrink-0" />
            <span>View 3-Step MBA Pricing Formula &amp; Cheat Sheet</span>
          </button>
        </header>

        {/* Top-Level Mode Tabs: Brand X-Ray vs Your Brand Tax Calculator */}
        <nav
          aria-label="App sections"
          className="grid grid-cols-2 gap-1.5 sm:gap-2 rounded-2xl border border-[#F5C542]/25 bg-[#0e192d]/90 p-1.5"
        >
          <button
            type="button"
            onClick={() => setActiveTab('xray')}
            className={`min-w-0 flex items-center justify-center gap-1.5 sm:gap-2 rounded-xl px-2.5 py-2.5 sm:px-4 sm:py-3 text-[11px] sm:text-sm font-extrabold transition ${
              activeTab === 'xray'
                ? 'bg-[#F5C542] text-[#14233D] shadow-lg'
                : 'text-[#F4EBDD]/75 hover:bg-white/5 hover:text-[#F4EBDD]'
            }`}
          >
            <ScanEye className="h-4 w-4 shrink-0" />
            <span className="truncate">Brand X-Ray</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('calculator')}
            className={`min-w-0 flex items-center justify-center gap-1.5 sm:gap-2 rounded-xl px-2 py-2.5 sm:px-4 sm:py-3 text-[11px] sm:text-sm font-extrabold leading-tight text-center transition ${
              activeTab === 'calculator'
                ? 'bg-[#F5C542] text-[#14233D] shadow-lg'
                : 'text-[#F4EBDD]/75 hover:bg-white/5 hover:text-[#F4EBDD]'
            }`}
          >
            <Calculator className="h-4 w-4 shrink-0" />
            <span>
              <span className="hidden sm:inline">Your </span>Brand Tax Calculator
            </span>
          </button>
        </nav>

        {activeTab === 'xray' ? (
          <>
            {/* Brand Tabs */}
            <div className="grid grid-cols-3 gap-1.5 sm:gap-3 rounded-2xl border border-white/10 bg-[#0e192d]/80 p-1.5">
              {BRAND_ORDER.map((id) => {
                const b = BRAND_CASE_STUDIES[id];
                const isActive = id === selectedBrand;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      setSelectedBrand(id);
                      setHighlightedLayer(null);
                      setHoveredLayer(null);
                    }}
                    className={`min-w-0 rounded-xl px-2 sm:px-3 py-2 sm:py-2.5 text-left transition ${
                      isActive
                        ? 'bg-[#1f3459] border border-[#F5C542]/50 shadow-lg'
                        : 'border border-transparent hover:bg-white/5'
                    }`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-x-1 min-w-0">
                      <span className="text-[11px] sm:text-sm font-extrabold text-[#F4EBDD]">
                        {b.brand}
                      </span>
                      <span className="font-mono-code text-[10px] sm:text-[11px] font-bold text-[#F5C542] shrink-0">
                        {b.retailPrice}
                      </span>
                    </div>
                    <div className="mt-0.5 flex items-center justify-between text-[10px] sm:text-xs text-[#F4EBDD]/65 min-w-0">
                      <span className="truncate">{b.product}</span>
                      <span className="hidden sm:inline font-mono-code text-[#F5C542]/90 shrink-0">
                        {b.layers.brandTax.percent}% Brand Tax
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Living ASCII Matrix Canvas */}
            <AsciiXRayCanvas
              brandId={selectedBrand}
              highlightedLayer={highlightedLayer}
              onActiveLayerHover={setHoveredLayer}
            />

            {/* Interactive 4-Layer Stacked Bar + Layer Toggles */}
            <section className="rounded-2xl border border-white/10 bg-[#182947]/90 p-4 sm:p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-sm sm:text-base font-extrabold text-[#F4EBDD]">
                    {study.brand} {study.product} — 4-Layer Unit Economics ({study.retailPrice})
                  </h2>
                  <p className="text-xs text-[#F4EBDD]/70">{study.tagline}</p>
                </div>
                <div className="flex items-center gap-2">
                  {highlightedLayer && (
                    <button
                      type="button"
                      onClick={() => setHighlightedLayer(null)}
                      className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-[#F4EBDD] hover:bg-white/10"
                    >
                      <RotateCcw className="h-3 w-3" /> Show all layers
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setActiveTab('calculator')}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#F5C542]/45 bg-[#F5C542]/15 px-3 py-1 text-[11px] font-bold text-[#F5C542] hover:bg-[#F5C542]/25 transition"
                  >
                    Test Your Own Product <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              </div>

              {/* Stacked visual bar */}
              <div className="flex h-3.5 w-full overflow-hidden rounded-full bg-[#0e192d] p-0.5 gap-0.5">
                {study.layerOrder.map((layerId) => {
                  const l = study.layers[layerId];
                  const dimmed = highlightedLayer !== null && highlightedLayer !== layerId;
                  return (
                    <button
                      key={layerId}
                      type="button"
                      title={`${l.label}: ${l.percent}% (${l.amount})`}
                      onClick={() =>
                        setHighlightedLayer((prev) => (prev === layerId ? null : layerId))
                      }
                      style={{
                        width: `${l.percent}%`,
                        backgroundColor: l.color,
                        opacity: dimmed ? 0.25 : 1,
                      }}
                      className="h-full rounded-full transition-opacity cursor-pointer"
                    />
                  );
                })}
              </div>

              {/* 4 Economics Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {study.layerOrder.map((layerId) => {
                  const layer = study.layers[layerId];
                  const isSelected = highlightedLayer === layerId;
                  return (
                    <button
                      key={layerId}
                      type="button"
                      onClick={() =>
                        setHighlightedLayer((prev) => (prev === layerId ? null : layerId))
                      }
                      className={`text-left rounded-xl border p-3.5 transition ${
                        isSelected
                          ? 'bg-[#14233D] ring-1 ring-[#F5C542]'
                          : 'bg-[#14233D]/70 border-white/10 hover:border-white/25'
                      }`}
                      style={{
                        borderColor: isSelected ? layer.color : undefined,
                      }}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span
                          className="font-mono-code text-[11px] font-bold uppercase tracking-wider"
                          style={{ color: layer.color }}
                        >
                          {layer.label}
                        </span>
                        <span className="font-mono-code text-sm font-black text-[#F4EBDD]">
                          {layer.percent}%
                        </span>
                      </div>
                      <div className="mt-1 text-lg font-extrabold text-[#F4EBDD]">{layer.amount}</div>
                      <p className="mt-1 text-xs leading-relaxed text-[#F4EBDD]/75">
                        {layer.description}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Moat Insight or Live Hover Status */}
              <div className="rounded-xl border border-[#F5C542]/20 bg-[#0e192d]/80 px-4 py-3 text-xs sm:text-sm text-[#F4EBDD]/85">
                {activeInspect ? (
                  <span>
                    <strong style={{ color: activeInspect.color }}>
                      X-Ray Focus — {activeInspect.label} ({activeInspect.percent}% · {activeInspect.amount}):
                    </strong>{' '}
                    {activeInspect.description}
                  </span>
                ) : (
                  <span>
                    <strong className="text-[#F5C542]">Strategic Moat:</strong> {study.moatInsight}
                  </span>
                )}
              </div>
            </section>
          </>
        ) : (
          <BrandTaxCalculator />
        )}
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-[#0e192d]/70 py-4 px-4">
        <div className="mx-auto flex max-w-4xl flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#F4EBDD]/70">
          <span>
            Built by <strong className="text-[#F4EBDD]">BizTech Journals</strong>
          </span>
          <div className="flex items-center gap-4">
            <a
              href="https://instagram.com/biz_tech_journals"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[#F5C542] hover:underline"
            >
              IG: @biz_tech_journals <ExternalLink className="h-3 w-3" />
            </a>
            <a
              href="https://youtube.com/@Biz_Tech_Journals"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[#F4EBDD] hover:text-[#F5C542]"
            >
              YT: BizTech Journals <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </footer>

      <CheatSheetDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </div>
  );
}

export default App;
