import React, { useState, useMemo } from 'react';
import { useCurrency } from '../context/CurrencyContext';
import {
  Calculator,
  Award,
  TrendingUp,
  Coins,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  PieChart,
  Percent,
  CheckCircle2,
  Building2,
  Info
} from 'lucide-react';

interface RoiCalculatorProps {
  initialPrice?: number;
  initialYield?: number;
  initialAppreciation?: number;
  onOpenEnquire?: (subject?: string) => void;
  className?: string;
  compact?: boolean;
}

export const RoiCalculator: React.FC<RoiCalculatorProps> = ({
  initialPrice = 2500000,
  initialYield = 8.5,
  initialAppreciation = 7.0,
  onOpenEnquire,
  className = '',
  compact = false
}) => {
  const { formatPrice } = useCurrency();

  // Core Calculator States
  const [propertyPrice, setPropertyPrice] = useState<number>(initialPrice);
  const [rentalStrategy, setRentalStrategy] = useState<'long-term' | 'short-term'>('long-term');
  const [expectedRentalYield, setExpectedRentalYield] = useState<number>(initialYield);
  const [annualAppreciation, setAnnualAppreciation] = useState<number>(initialAppreciation);
  const [holdingYears, setHoldingYears] = useState<number>(5);
  const [serviceChargesPerSqFt, setServiceChargesPerSqFt] = useState<number>(18);
  const [estimatedSqFt, setEstimatedSqFt] = useState<number>(1200);
  const [isMortgage, setIsMortgage] = useState<boolean>(false);
  const [mortgageLTV, setMortgageLTV] = useState<number>(60);
  const [mortgageRate, setMortgageRate] = useState<number>(4.75);

  // Auto-adjust yield suggestions based on rental strategy
  const handleStrategyChange = (strat: 'long-term' | 'short-term') => {
    setRentalStrategy(strat);
    if (strat === 'short-term') {
      setExpectedRentalYield(10.5);
    } else {
      setExpectedRentalYield(8.2);
    }
  };

  // Calculations
  const calculatedMetrics = useMemo(() => {
    const grossAnnualRent = (propertyPrice * expectedRentalYield) / 100;
    const annualServiceCharges = serviceChargesPerSqFt * estimatedSqFt;
    const netAnnualRent = Math.max(0, grossAnnualRent - annualServiceCharges);
    const totalNetRent = netAnnualRent * holdingYears;

    // Compound capital growth
    const futurePropertyValue = propertyPrice * Math.pow(1 + annualAppreciation / 100, holdingYears);
    const capitalGain = futurePropertyValue - propertyPrice;

    // Golden Visa Threshold (AED 2,000,000)
    const qualifiesGoldenVisa = propertyPrice >= 2000000;

    // Mortgage calculations if applicable
    let initialEquity = propertyPrice;
    let totalInterestPaid = 0;
    let totalNetProfit = totalNetRent + capitalGain;

    if (isMortgage) {
      const loanAmount = (propertyPrice * mortgageLTV) / 100;
      initialEquity = propertyPrice - loanAmount;
      // Simple annual interest approximation for holding period
      const annualInterest = loanAmount * (mortgageRate / 100);
      totalInterestPaid = annualInterest * holdingYears;
      totalNetProfit = totalNetRent + capitalGain - totalInterestPaid;
    }

    const netReturnOnEquity = ((totalNetProfit / initialEquity) * 100).toFixed(1);
    const annualizedROE = (parseFloat(netReturnOnEquity) / holdingYears).toFixed(1);

    return {
      grossAnnualRent,
      annualServiceCharges,
      netAnnualRent,
      totalNetRent,
      futurePropertyValue,
      capitalGain,
      qualifiesGoldenVisa,
      initialEquity,
      totalInterestPaid,
      totalNetProfit,
      netReturnOnEquity,
      annualizedROE
    };
  }, [
    propertyPrice,
    expectedRentalYield,
    serviceChargesPerSqFt,
    estimatedSqFt,
    holdingYears,
    annualAppreciation,
    isMortgage,
    mortgageLTV,
    mortgageRate
  ]);

  // Quick Preset Handlers
  const applyPreset = (price: number, sqft: number, yieldPct: number) => {
    setPropertyPrice(price);
    setEstimatedSqFt(sqft);
    setExpectedRentalYield(yieldPct);
  };

  return (
    <div
      id="roi-calculator"
      className={`bg-white border border-[#E8E4DC] rounded-3xl p-6 sm:p-8 lg:p-10 shadow-xl relative overflow-hidden ${className}`}
    >
      {/* Decorative subtle background accents */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#FAF9F5] rounded-full filter blur-3xl -z-0 opacity-60 pointer-events-none"></div>

      <div className="relative z-10">
        {/* Header Title */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-6 border-b border-[#E8E4DC]">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-[#FAF9F5] text-[#8C6D3F] flex items-center justify-center border border-[#E8E4DC] shadow-xs shrink-0">
              <Calculator className="w-6 h-6" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FAF9F5] border border-[#E8E4DC] text-[#8C6D3F] text-[10px] font-bold uppercase tracking-wider mb-1">
                <Sparkles className="w-3 h-3 text-[#8C6D3F]" />
                <span>RERA & Dubai Land Dept Compliant Simulation</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#18181B] font-['Italiana',serif] tracking-tight">
                Dubai Real Estate ROI & Yield Calculator
              </h3>
              <p className="text-xs sm:text-sm text-[#52525B] font-light">
                Model 0% tax net rental cash flow, mortgage leverage, and 5-year capital appreciation.
              </p>
            </div>
          </div>

          {/* Golden Visa Status Live Indicator */}
          <div
            className={`px-4 py-2.5 rounded-2xl border flex items-center gap-3 self-start md:self-auto transition shadow-xs ${
              calculatedMetrics.qualifiesGoldenVisa
                ? 'bg-emerald-50/80 border-emerald-200 text-emerald-900'
                : 'bg-amber-50/80 border-amber-200 text-amber-900'
            }`}
          >
            <div
              className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs ${
                calculatedMetrics.qualifiesGoldenVisa
                  ? 'bg-emerald-600 text-white'
                  : 'bg-amber-600 text-white'
              }`}
            >
              10Y
            </div>
            <div>
              <span className="block text-xs font-bold leading-tight">
                {calculatedMetrics.qualifiesGoldenVisa
                  ? '10-Year Golden Visa Eligible'
                  : 'Below Visa Threshold'}
              </span>
              <span className="text-[10px] opacity-80">
                {calculatedMetrics.qualifiesGoldenVisa
                  ? 'Qualifies buyer & family for UAE residency'
                  : 'Minimum purchase AED 2,000,000 ($545k)'}
              </span>
            </div>
          </div>
        </div>

        {/* Quick Tier Presets */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          <span className="text-xs font-bold text-[#71717A] uppercase tracking-wider mr-1 flex items-center gap-1">
            <Coins className="w-3.5 h-3.5 text-[#8C6D3F]" /> Presets:
          </span>
          <button
            onClick={() => applyPreset(1250000, 680, 8.8)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
              propertyPrice === 1250000
                ? 'bg-[#18181B] text-white shadow-xs'
                : 'bg-[#FAF9F5] text-[#52525B] border border-[#E8E4DC] hover:border-[#8C6D3F]'
            }`}
          >
            JVC / Studio (AED 1.25M)
          </button>
          <button
            onClick={() => applyPreset(2450000, 1150, 8.4)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
              propertyPrice === 2450000
                ? 'bg-[#18181B] text-white shadow-xs'
                : 'bg-[#FAF9F5] text-[#52525B] border border-[#E8E4DC] hover:border-[#8C6D3F]'
            }`}
          >
            Downtown 2BR (AED 2.45M)
          </button>
          <button
            onClick={() => applyPreset(4950000, 2200, 7.8)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
              propertyPrice === 4950000
                ? 'bg-[#18181B] text-white shadow-xs'
                : 'bg-[#FAF9F5] text-[#52525B] border border-[#E8E4DC] hover:border-[#8C6D3F]'
            }`}
          >
            Palm Jumeirah Waterfront (AED 4.95M)
          </button>
          <button
            onClick={() => applyPreset(19800000, 5200, 7.0)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
              propertyPrice === 19800000
                ? 'bg-[#18181B] text-white shadow-xs'
                : 'bg-[#FAF9F5] text-[#52525B] border border-[#E8E4DC] hover:border-[#8C6D3F]'
            }`}
          >
            Bugatti Sky Penthouse (AED 19.8M)
          </button>
        </div>

        {/* 2-Column Interactive Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Inputs Column (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            {/* 1. Property Purchase Price Slider */}
            <div className="bg-[#FAF9F5] p-5 rounded-2xl border border-[#E8E4DC]">
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold text-[#18181B] uppercase tracking-wider flex items-center gap-1.5">
                  <Building2 className="w-4 h-4 text-[#8C6D3F]" />
                  <span>Property Purchase Price</span>
                </label>
                <span className="text-base sm:text-lg font-bold text-[#8C6D3F] font-['Italiana',serif]">
                  {formatPrice(propertyPrice)}
                </span>
              </div>
              <input
                type="range"
                min={750000}
                max={30000000}
                step={250000}
                value={propertyPrice}
                onChange={(e) => setPropertyPrice(Number(e.target.value))}
                className="w-full accent-[#8C6D3F] bg-[#E8E4DC] h-2.5 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-[#71717A] mt-1.5 font-medium">
                <span>AED 750K</span>
                <span className="text-emerald-700 font-bold">AED 2.0M (Golden Visa)</span>
                <span>AED 30M+</span>
              </div>
            </div>

            {/* 2. Rental Strategy & Yield Selection */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-[#18181B] uppercase tracking-wider">
                  Rental Strategy & Expected Yield
                </label>
                <span className="text-sm font-bold text-[#8C6D3F]">
                  {expectedRentalYield}% Gross Yield
                </span>
              </div>

              {/* Strategy Toggle Tabs */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleStrategyChange('long-term')}
                  className={`p-3 rounded-xl border text-left transition cursor-pointer ${
                    rentalStrategy === 'long-term'
                      ? 'bg-[#18181B] text-white border-[#18181B] shadow-sm'
                      : 'bg-white text-[#52525B] border-[#E8E4DC] hover:border-[#8C6D3F]'
                  }`}
                >
                  <span className="block text-xs font-bold">Long-Term Standard Lease</span>
                  <span className="text-[10px] opacity-80">1-Year Tenancy Contracts (7% - 9%)</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleStrategyChange('short-term')}
                  className={`p-3 rounded-xl border text-left transition cursor-pointer ${
                    rentalStrategy === 'short-term'
                      ? 'bg-[#8C6D3F] text-white border-[#8C6D3F] shadow-sm'
                      : 'bg-white text-[#52525B] border-[#E8E4DC] hover:border-[#8C6D3F]'
                  }`}
                >
                  <span className="block text-xs font-bold">Luxury Holiday Home / Airbnb</span>
                  <span className="text-[10px] opacity-80">Prime Waterfront & Downtown (10% - 13%)</span>
                </button>
              </div>

              <input
                type="range"
                min={4.5}
                max={14}
                step={0.25}
                value={expectedRentalYield}
                onChange={(e) => setExpectedRentalYield(Number(e.target.value))}
                className="w-full accent-[#8C6D3F] bg-[#E8E4DC] h-2 rounded-lg cursor-pointer"
              />
            </div>

            {/* 3. Holding Period & Capital Appreciation */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Annual Appreciation */}
              <div className="p-4 rounded-xl bg-white border border-[#E8E4DC] space-y-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-[#52525B]">Annual Capital Growth</span>
                  <span className="text-[#8C6D3F] font-bold">+{annualAppreciation}% p.a.</span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={15}
                  step={0.5}
                  value={annualAppreciation}
                  onChange={(e) => setAnnualAppreciation(Number(e.target.value))}
                  className="w-full accent-[#8C6D3F] bg-[#E8E4DC] h-2 rounded-lg cursor-pointer"
                />
                <span className="text-[10px] text-[#71717A] block">
                  Historical prime Dubai avg: 6.5% - 9.0%
                </span>
              </div>

              {/* Holding Period */}
              <div className="p-4 rounded-xl bg-white border border-[#E8E4DC] space-y-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-[#52525B]">Investment Horizon</span>
                  <span className="text-[#8C6D3F] font-bold">{holdingYears} Years</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={10}
                  step={1}
                  value={holdingYears}
                  onChange={(e) => setHoldingYears(Number(e.target.value))}
                  className="w-full accent-[#8C6D3F] bg-[#E8E4DC] h-2 rounded-lg cursor-pointer"
                />
                <span className="text-[10px] text-[#71717A] block">
                  Recommended off-plan exit: 3–5 years
                </span>
              </div>
            </div>

            {/* 4. Financing Toggle (Cash vs Mortgage Leverage) */}
            <div className="p-4 rounded-xl bg-white border border-[#E8E4DC] space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Coins className="w-4 h-4 text-[#8C6D3F]" />
                  <span className="text-xs font-bold text-[#18181B]">Financing Method:</span>
                </div>
                <div className="flex items-center gap-1.5 p-1 rounded-lg bg-[#FAF9F5] border border-[#E8E4DC]">
                  <button
                    type="button"
                    onClick={() => setIsMortgage(false)}
                    className={`px-3 py-1 rounded-md text-xs font-semibold transition ${
                      !isMortgage
                        ? 'bg-[#18181B] text-white shadow-xs'
                        : 'text-[#71717A] hover:text-[#18181B]'
                    }`}
                  >
                    100% Cash
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsMortgage(true)}
                    className={`px-3 py-1 rounded-md text-xs font-semibold transition ${
                      isMortgage
                        ? 'bg-[#8C6D3F] text-white shadow-xs'
                        : 'text-[#71717A] hover:text-[#18181B]'
                    }`}
                  >
                    Mortgage Leveraged
                  </button>
                </div>
              </div>

              {isMortgage && (
                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[#E8E4DC]">
                  <div>
                    <div className="flex justify-between text-[11px] font-semibold mb-1">
                      <span>Loan-to-Value (LTV)</span>
                      <span className="text-[#8C6D3F]">{mortgageLTV}%</span>
                    </div>
                    <input
                      type="range"
                      min={40}
                      max={80}
                      step={5}
                      value={mortgageLTV}
                      onChange={(e) => setMortgageLTV(Number(e.target.value))}
                      className="w-full accent-[#8C6D3F] bg-[#E8E4DC] h-1.5 rounded-lg cursor-pointer"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-[11px] font-semibold mb-1">
                      <span>Interest Rate</span>
                      <span className="text-[#8C6D3F]">{mortgageRate}%</span>
                    </div>
                    <input
                      type="range"
                      min={3.5}
                      max={7.5}
                      step={0.25}
                      value={mortgageRate}
                      onChange={(e) => setMortgageRate(Number(e.target.value))}
                      className="w-full accent-[#8C6D3F] bg-[#E8E4DC] h-1.5 rounded-lg cursor-pointer"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Results & Projections Dashboard (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="bg-[#FAF9F5] border border-[#E8E4DC] rounded-3xl p-6 sm:p-7 space-y-5 shadow-sm">
              <div className="flex items-center justify-between pb-3 border-b border-[#E8E4DC]">
                <span className="text-xs font-bold uppercase tracking-wider text-[#71717A]">
                  Projected Financial Returns
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800">
                  0% UAE Tax
                </span>
              </div>

              {/* Major ROI Highlight Box */}
              <div className="p-5 rounded-2xl bg-white border border-[#E8E4DC] text-center space-y-1.5 shadow-sm">
                <span className="text-[11px] font-bold text-[#71717A] uppercase tracking-wider block">
                  Total Projected Net Profit ({holdingYears} Years)
                </span>
                <div className="text-3xl sm:text-4xl font-bold text-[#8C6D3F] font-['Italiana',serif]">
                  +{formatPrice(calculatedMetrics.totalNetProfit)}
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>+{calculatedMetrics.netReturnOnEquity}% Total Return on Equity</span>
                </div>
              </div>

              {/* Breakdown List */}
              <div className="space-y-3 text-xs">
                <div className="flex items-center justify-between pb-2.5 border-b border-[#E8E4DC]">
                  <span className="text-[#52525B]">Annual Net Rental Income:</span>
                  <span className="font-bold text-emerald-700">
                    {formatPrice(calculatedMetrics.netAnnualRent)} / year
                  </span>
                </div>

                <div className="flex items-center justify-between pb-2.5 border-b border-[#E8E4DC]">
                  <span className="text-[#52525B]">Cumulative {holdingYears}-Yr Net Rent:</span>
                  <span className="font-bold text-[#18181B]">
                    {formatPrice(calculatedMetrics.totalNetRent)}
                  </span>
                </div>

                <div className="flex items-center justify-between pb-2.5 border-b border-[#E8E4DC]">
                  <span className="text-[#52525B]">Projected Asset Value ({holdingYears}Y):</span>
                  <span className="font-bold text-[#8C6D3F]">
                    {formatPrice(calculatedMetrics.futurePropertyValue)}
                  </span>
                </div>

                <div className="flex items-center justify-between pb-2.5 border-b border-[#E8E4DC]">
                  <span className="text-[#52525B]">Capital Gain Profit:</span>
                  <span className="font-bold text-emerald-700">
                    +{formatPrice(calculatedMetrics.capitalGain)}
                  </span>
                </div>

                {isMortgage && (
                  <div className="flex items-center justify-between pb-2.5 border-b border-[#E8E4DC] text-rose-700">
                    <span>Estimated Interest Cost:</span>
                    <span className="font-bold">-{formatPrice(calculatedMetrics.totalInterestPaid)}</span>
                  </div>
                )}

                <div className="flex items-center justify-between pt-1">
                  <span className="font-semibold text-[#18181B]">Annualized Net Return (ROE):</span>
                  <span className="font-bold text-[#8C6D3F] text-sm">
                    {calculatedMetrics.annualizedROE}% p.a.
                  </span>
                </div>
              </div>

              {/* RERA Escrow Security Note */}
              <div className="p-3.5 rounded-xl bg-white border border-[#E8E4DC] text-[11px] text-[#52525B] flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>100% Escrow Protected:</strong> Under UAE Law No. 8, developer funds are locked in DLD-audited escrow and disbursed only as construction milestones are verified.
                </span>
              </div>
            </div>

            {/* Direct VIP Financial Model Request CTA */}
            <button
              type="button"
              onClick={() => {
                const summary = `ROI Consultation (Budget: ${formatPrice(
                  propertyPrice
                )}, Yield: ${expectedRentalYield}%, Horizon: ${holdingYears}Y)`;
                if (onOpenEnquire) {
                  onOpenEnquire(summary);
                }
              }}
              className="w-full py-4 px-6 rounded-2xl gold-gradient-btn text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition hover:opacity-95 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Request Tailored PDF Cash Flow Model</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
