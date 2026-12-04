import React, { useMemo, useState } from 'react';
import { Copy, Check, TrendingUp, Sliders, Sparkles, DollarSign } from 'lucide-react';

function getTierInfo(diffScore: number): {
  title: string;
  targetBrandTaxPct: number;
  advice: string;
  badgeColor: string;
} {
  if (diffScore <= 3) {
    return {
      title: 'Commodity Trap',
      targetBrandTaxPct: 18,
      advice:
        'Buyers compare you primarily on price. Add workflow integration, packaging theater, or guaranteed SLAs before raising price.',
      badgeColor: '#e75131',
    };
  }
  if (diffScore <= 6) {
    return {
      title: 'Differentiated Challenger',
      targetBrandTaxPct: 32,
      advice:
        'You have a real feature edge. Shift messaging from specs to buyer ROI and test a +20% tier anchor immediately.',
      badgeColor: '#67e8f9',
    };
  }
  if (diffScore <= 8) {
    return {
      title: 'Category Leader',
      targetBrandTaxPct: 48,
      advice:
        'Strong moat and brand recall. You are likely undercharging early adopters—introduce a flagship Pro tier with 2x perceived status.',
      badgeColor: '#F5C542',
    };
  }
  return {
    title: 'Cult / Veblen Moat',
    targetBrandTaxPct: 62,
    advice:
      'High price signals prestige and trust. Protect scarcity, tighten discounting, and capture full Brand Tax margin.',
    badgeColor: '#589358',
  };
}

export const BrandTaxCalculator: React.FC = () => {
  const [productName, setProductName] = useState('Flagship SaaS / DTC Product');
  const [costInput, setCostInput] = useState<number>(38);
  const [priceInput, setPriceInput] = useState<number>(120);
  const [diffScore, setDiffScore] = useState<number>(7);
  const [monthlyUnits, setMonthlyUnits] = useState<number>(250);
  const [copied, setCopied] = useState(false);

  const metrics = useMemo(() => {
    const cost = Math.max(0, Number.isFinite(costInput) ? costInput : 0);
    const price = Math.max(0.01, Number.isFinite(priceInput) ? priceInput : 1);
    const units = Math.max(1, Number.isFinite(monthlyUnits) ? monthlyUnits : 1);

    const currentProfit = price - cost;
    const brandTaxPct = Math.max(0, Math.round(((price - cost) / price) * 1000) / 10);
    const cogsPct = Math.min(100, Math.round((cost / price) * 1000) / 10);

    // +20% Value-Based Price Increase simulation
    const newPrice = Math.round(price * 1.2 * 100) / 100;
    const newProfit = newPrice - cost;
    const extraProfitPerUnit = newProfit - currentProfit; // = 0.20 * price
    const profitLiftPct =
      currentProfit > 0 ? Math.round((extraProfitPerUnit / currentProfit) * 1000) / 10 : 100;
    const newBrandTaxPct = Math.max(0, Math.round(((newPrice - cost) / newPrice) * 1000) / 10);
    const extraMonthlyProfit = extraProfitPerUnit * units;
    const extraAnnualProfit = extraMonthlyProfit * 12;

    const tier = getTierInfo(diffScore);
    const pricingGapPct = Math.round((tier.targetBrandTaxPct - brandTaxPct) * 10) / 10;

    return {
      cost,
      price,
      units,
      currentProfit,
      brandTaxPct,
      cogsPct,
      newPrice,
      newProfit,
      extraProfitPerUnit,
      profitLiftPct,
      newBrandTaxPct,
      extraMonthlyProfit,
      extraAnnualProfit,
      tier,
      pricingGapPct,
    };
  }, [costInput, priceInput, diffScore, monthlyUnits]);

  const mbaSummaryText = useMemo(() => {
    return [
      `BIZTECH JOURNALS — BRAND TAX X-RAY SUMMARY`,
      `Product: ${productName.trim() || 'My Product'}`,
      `----------------------------------------`,
      `• Product Cost (COGS): $${metrics.cost.toFixed(2)} (${metrics.cogsPct.toFixed(1)}%)`,
      `• Current Price: $${metrics.price.toFixed(2)}`,
      `• Current Brand Tax / Margin Wedge: ${metrics.brandTaxPct.toFixed(1)}% ($${metrics.currentProfit.toFixed(2)}/unit)`,
      `• Differentiation Score: ${diffScore}/10 (${metrics.tier.title})`,
      `• Recommended Target Brand Tax: ${metrics.tier.targetBrandTaxPct}%`,
      ``,
      `+20% VALUE-BASED PRICE INCREASE IMPACT:`,
      `• New Price: $${metrics.newPrice.toFixed(2)} (New Brand Tax: ${metrics.newBrandTaxPct.toFixed(1)}%)`,
      `• Extra Profit per Unit: +$${metrics.extraProfitPerUnit.toFixed(2)} (+${metrics.profitLiftPct.toFixed(1)}% profit lift)`,
      `• Extra Monthly Profit (${metrics.units} units/mo): +$${Math.round(metrics.extraMonthlyProfit).toLocaleString()}`,
      `• Extra Annual Profit: +$${Math.round(metrics.extraAnnualProfit).toLocaleString()}`,
      ``,
      `MBA Pricing Playbook: ${metrics.tier.advice}`,
      `Built with BizTech Journals Brand Tax X-Ray (@biz_tech_journals)`,
    ].join('\n');
  }, [productName, metrics, diffScore]);

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(mbaSummaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback textarea copy
      const el = document.createElement('textarea');
      el.value = mbaSummaryText;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <div className="space-y-5">
      {/* Inputs + Results Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left: Input Controls */}
        <section className="lg:col-span-5 rounded-2xl border border-white/10 bg-[#182947]/90 p-5 space-y-4">
          <div className="flex items-center gap-2">
            <Sliders className="h-4 w-4 text-[#F5C542]" />
            <h2 className="text-base font-extrabold text-[#F4EBDD]">
              Enter Your Product Economics
            </h2>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#F4EBDD]/75 mb-1.5">
              Product / Offer Name
            </label>
            <input
              type="text"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              placeholder="e.g., AI Analytics SaaS, Leather Tote"
              className="w-full rounded-xl border border-white/15 bg-[#0e192d] px-3.5 py-2.5 text-sm text-[#F4EBDD] focus:border-[#F5C542] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#F4EBDD]/75 mb-1.5">
                Product Cost / COGS ($)
              </label>
              <div className="relative">
                <DollarSign className="h-3.5 w-3.5 text-[#F4EBDD]/50 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="number"
                  min={0}
                  step="any"
                  value={costInput}
                  onChange={(e) => setCostInput(Math.max(0, Number(e.target.value)))}
                  className="w-full rounded-xl border border-white/15 bg-[#0e192d] pl-8 pr-3 py-2.5 font-mono-code text-sm font-bold text-[#F4EBDD] focus:border-[#F5C542] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#F4EBDD]/75 mb-1.5">
                Current Price ($)
              </label>
              <div className="relative">
                <DollarSign className="h-3.5 w-3.5 text-[#F5C542] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="number"
                  min={1}
                  step="any"
                  value={priceInput}
                  onChange={(e) => setPriceInput(Math.max(1, Number(e.target.value)))}
                  className="w-full rounded-xl border border-white/15 bg-[#0e192d] pl-8 pr-3 py-2.5 font-mono-code text-sm font-bold text-[#F5C542] focus:border-[#F5C542] focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Differentiation Slider */}
          <div className="rounded-xl border border-white/10 bg-[#0e192d]/80 p-3.5 space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-[#F4EBDD]/85">
                Perceived Differentiation Score
              </label>
              <span
                className="font-mono-code text-sm font-black"
                style={{ color: metrics.tier.badgeColor }}
              >
                {diffScore} / 10
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={10}
              step={1}
              value={diffScore}
              onChange={(e) => setDiffScore(Number(e.target.value))}
              className="w-full accent-[#F5C542] cursor-pointer"
            />
            <div className="flex items-center justify-between text-[11px] text-[#F4EBDD]/60">
              <span>1 · Commodity</span>
              <span className="font-bold" style={{ color: metrics.tier.badgeColor }}>
                {metrics.tier.title}
              </span>
              <span>10 · Cult Moat</span>
            </div>
          </div>

          {/* Monthly Unit Volume */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-semibold text-[#F4EBDD]/75">
                Monthly Sales Volume (Units / Seats)
              </label>
              <span className="font-mono-code text-xs font-bold text-[#67e8f9]">
                {metrics.units.toLocaleString()} / mo
              </span>
            </div>
            <input
              type="range"
              min={10}
              max={2000}
              step={10}
              value={monthlyUnits}
              onChange={(e) => setMonthlyUnits(Number(e.target.value))}
              className="w-full accent-[#67e8f9] cursor-pointer"
            />
          </div>
        </section>

        {/* Right: Live X-Ray Readout + +20% Simulator */}
        <section className="lg:col-span-7 space-y-4">
          {/* Top KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-2xl border border-[#F5C542]/35 bg-[#0e192d]/90 p-4">
              <span className="font-mono-code text-[11px] font-bold uppercase tracking-wider text-[#F5C542]">
                Your Current Brand Tax
              </span>
              <div className="mt-1 flex items-baseline gap-2.5">
                <span className="font-mono-code text-4xl font-black text-[#F5C542]">
                  {metrics.brandTaxPct.toFixed(1)}%
                </span>
                <span className="font-mono-code text-xs text-[#F4EBDD]/75">
                  (${metrics.currentProfit.toFixed(2)}/unit)
                </span>
              </div>
              <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-white/10 flex">
                <div
                  style={{ width: `${metrics.cogsPct}%`, backgroundColor: '#F4EBDD' }}
                  className="h-full"
                />
                <div
                  style={{ width: `${Math.max(0, 100 - metrics.cogsPct)}%`, backgroundColor: '#F5C542' }}
                  className="h-full"
                />
              </div>
              <div className="mt-1.5 flex justify-between font-mono-code text-[10px] text-[#F4EBDD]/65">
                <span>COGS: {metrics.cogsPct.toFixed(1)}%</span>
                <span>Target for {diffScore}/10: {metrics.tier.targetBrandTaxPct}%</span>
              </div>
            </div>

            <div className="rounded-2xl border border-[#589358]/50 bg-[#589358]/15 p-4">
              <div className="flex items-center justify-between">
                <span className="font-mono-code text-[11px] font-bold uppercase tracking-wider text-[#7be07b]">
                  +20% Value-Based Price Lift
                </span>
                <TrendingUp className="h-4 w-4 text-[#7be07b]" />
              </div>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="font-mono-code text-3xl sm:text-4xl font-black text-white">
                  +${Math.round(metrics.extraMonthlyProfit).toLocaleString()}
                </span>
                <span className="text-xs font-semibold text-[#F4EBDD]/80">/ mo extra profit</span>
              </div>
              <p className="mt-2 text-xs text-[#F4EBDD]/85 leading-relaxed">
                Raising price <span className="font-mono-code text-white">${metrics.price.toFixed(2)}</span> →{' '}
                <span className="font-mono-code font-bold text-[#F5C542]">${metrics.newPrice.toFixed(2)}</span> unlocks{' '}
                <strong className="text-[#7be07b]">+{metrics.profitLiftPct.toFixed(1)}%</strong> more profit per unit (
                <span className="font-mono-code">+${Math.round(metrics.extraAnnualProfit).toLocaleString()}/yr</span>) at zero extra COGS.
              </p>
            </div>
          </div>

          {/* MBA Diagnosis */}
          <div className="rounded-2xl border border-white/10 bg-[#182947]/90 p-4 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#F5C542]" />
                <span className="text-sm font-extrabold text-[#F4EBDD]">
                  Strategic Diagnosis: {metrics.tier.title}
                </span>
              </div>
              <span className="font-mono-code text-xs px-2.5 py-0.5 rounded-full bg-[#0e192d] border border-white/15 text-[#F5C542]">
                {metrics.pricingGapPct > 0
                  ? `${metrics.pricingGapPct}% Untapped Brand Tax Room`
                  : `Capturing Above-Benchmark Margin`}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#F4EBDD]/80 leading-relaxed">
              {metrics.tier.advice}
            </p>
          </div>

          {/* Copyable 1-Page MBA Pricing Summary */}
          <div className="rounded-2xl border border-[#F5C542]/25 bg-[#0e192d]/95 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono-code text-xs font-bold uppercase tracking-wider text-[#F5C542]">
                1-Page MBA Pricing Summary
              </span>
              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#F5C542] px-3.5 py-2 text-xs font-extrabold text-[#14233D] hover:bg-[#ffd15c] active:scale-[0.98] transition"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" /> Copied MBA Summary!
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" /> Copy 1-Page MBA Pricing Summary
                  </>
                )}
              </button>
            </div>
            <pre className="overflow-x-auto rounded-xl border border-white/10 bg-[#091121] p-3.5 font-mono-code text-[11px] leading-relaxed text-[#F4EBDD]/85 whitespace-pre-wrap">
              {mbaSummaryText}
            </pre>
          </div>
        </section>
      </div>
    </div>
  );
};
