import React from 'react';
import { X, Layers, Sparkles, Lock, ExternalLink } from 'lucide-react';
import { BRAND_CASE_STUDIES, BRAND_ORDER } from '../data/brandEconomics';

interface CheatSheetDrawerProps {
  open: boolean;
  onClose: () => void;
}

export const CheatSheetDrawer: React.FC<CheatSheetDrawerProps> = ({ open, onClose }) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#091221]/80 backdrop-blur-sm p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl border border-[#F5C542]/30 bg-[#14233D] text-[#F4EBDD] shadow-[0_30px_100px_rgba(0,0,0,0.75)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-[#14233D]/95 px-5 py-4 backdrop-blur-md">
          <div>
            <span className="font-mono-code text-[11px] font-bold uppercase tracking-widest text-[#F5C542]">
              BizTech Journals · Cheat Sheet
            </span>
            <h2 className="text-lg sm:text-xl font-extrabold text-[#F4EBDD]">
              3-Step MBA Brand Pricing Formula
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cheat sheet"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#F4EBDD] hover:bg-white/15 transition"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-5">
          {/* Core equation banner */}
          <div className="rounded-2xl border border-[#F5C542]/30 bg-[#1b2d4d] p-4 text-center">
            <p className="font-mono-code text-xs uppercase tracking-widest text-[#F4EBDD]/70">
              The 4-Layer Brand Tax Equation
            </p>
            <p className="mt-1.5 font-mono-code text-sm sm:text-base font-bold text-[#F5C542]">
              Retail = COGS + R&amp;D/Ops + Ecosystem/Scarcity Moat + Pure Brand Tax
            </p>
          </div>

          {/* 3-Step Formula */}
          <div className="grid gap-3">
            <div className="rounded-2xl border border-white/10 bg-[#182947] p-4 flex gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F4EBDD]/10 text-[#F4EBDD]">
                <Layers className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-bold text-[#F4EBDD]">
                  1. Compress &amp; Anchor Away From Cost-Plus
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#F4EBDD]/80">
                  Commodity businesses price at <span className="font-mono-code text-[#F5C542]">COGS × 1.3</span>. Category leaders separate price from bill-of-materials and anchor to the status, convenience, or risk-elimination outcome.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#182947] p-4 flex gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#e75131]/20 text-[#e75131]">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-bold text-[#F4EBDD]">
                  2. Engineer the Margin Wedge (Lock-In × Ritual)
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#F4EBDD]/80">
                  Starbucks turns <span className="font-mono-code text-[#F4EBDD]">$0.80</span> of coffee into <span className="font-mono-code text-[#F5C542]">$5.75</span> via habit loops; Apple pairs 22% ecosystem lock-in with 35% pure brand tax.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#182947] p-4 flex gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F5C542]/20 text-[#F5C542]">
                <Lock className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-bold text-[#F4EBDD]">
                  3. Defend the Brand Tax With Structural Moats
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#F4EBDD]/80">
                  High margins attract clones unless protected by switching costs (Apple iOS), real-estate/habit loops (Starbucks), or engineered scarcity (Rolex AD waitlists).
                </p>
              </div>
            </div>
          </div>

          {/* 4-Layer Comparison Table */}
          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0e192d]">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="border-b border-white/10 bg-white/5 font-mono-code text-[11px] uppercase text-[#F5C542]">
                <tr>
                  <th className="px-4 py-3">Brand</th>
                  <th className="px-3 py-3">Retail</th>
                  <th className="px-3 py-3">COGS</th>
                  <th className="px-3 py-3">Ops/Craft</th>
                  <th className="px-3 py-3 text-[#67e8f9]">Moat/Lock-In</th>
                  <th className="px-4 py-3">Brand Tax</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {BRAND_ORDER.map((id) => {
                  const b = BRAND_CASE_STUDIES[id];
                  return (
                    <tr key={id} className="hover:bg-white/5">
                      <td className="px-4 py-3 font-semibold text-[#F4EBDD]">
                        {b.brand} <span className="text-xs text-[#F4EBDD]/60">({b.product})</span>
                      </td>
                      <td className="px-3 py-3 font-mono-code">{b.retailPrice}</td>
                      <td className="px-3 py-3 font-mono-code text-[#F4EBDD]/85">
                        {b.layers.cogs.percent}% ({b.layers.cogs.amount})
                      </td>
                      <td className="px-3 py-3 font-mono-code text-[#e75131]">
                        {b.layers.ops.percent}% ({b.layers.ops.amount})
                      </td>
                      <td className="px-3 py-3 font-mono-code text-[#67e8f9]">
                        {b.layers.ecosystem.percent}% ({b.layers.ecosystem.amount})
                      </td>
                      <td className="px-4 py-3 font-mono-code font-bold text-[#F5C542]">
                        {b.layers.brandTax.percent}% ({b.layers.brandTax.amount})
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* CTA Footer */}
          <div className="rounded-2xl border border-[#589358]/40 bg-[#589358]/15 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-sm font-bold text-[#F4EBDD]">
                Want more visual business breakdowns?
              </p>
              <p className="text-xs text-[#F4EBDD]/75">
                Follow @biz_tech_journals &amp; subscribe to @Biz_Tech_Journals.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <a
                href="https://instagram.com/biz_tech_journals"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#e75131] px-3.5 py-2 text-xs font-bold text-white hover:opacity-90 transition"
              >
                @biz_tech_journals <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://youtube.com/@Biz_Tech_Journals"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F5C542] px-3.5 py-2 text-xs font-bold text-[#14233D] hover:opacity-90 transition"
              >
                BizTech Journals <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
