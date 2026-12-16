'use client';

import { useState, useMemo } from 'react';
import { ToolLayout } from '@/components/ToolLayout';
import { calculateEMI } from '@/lib/utility-engine';
import { toast } from 'sonner';
import { Calculator, DollarSign, Calendar, Percent, Share2, Copy, PieChart, ShieldCheck, Check } from 'lucide-react';

export default function EMICalculatorPage() {
  const [amount, setAmount] = useState(2500000);
  const [rate, setRate] = useState(8.5);
  const [tenureYears, setTenureYears] = useState(20);
  const [copied, setCopied] = useState(false);

  const emiData = useMemo(() => {
    return calculateEMI(amount, rate, tenureYears * 12);
  }, [amount, rate, tenureYears]);

  const handleShareWhatsApp = () => {
    const msg = `💰 Loan EMI Summary: Monthly EMI = ₹${emiData.monthlyEMI.toLocaleString('en-IN')}/mo | Loan Amount = ₹${emiData.principal.toLocaleString('en-IN')} | Total Interest = ₹${emiData.totalInterest.toLocaleString('en-IN')} (${rate}% for ${tenureYears} yrs). Calculate your loan EMI at FileZenith: https://www.filezenith.com/utility/emi-calculator`;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const handleCopySummary = async () => {
    const text = `Loan EMI Details:\nMonthly EMI: ₹${emiData.monthlyEMI.toLocaleString('en-IN')}\nPrincipal Amount: ₹${emiData.principal.toLocaleString('en-IN')}\nTotal Interest: ₹${emiData.totalInterest.toLocaleString('en-IN')}\nTotal Repayment: ₹${emiData.totalPayment.toLocaleString('en-IN')}\nInterest Rate: ${rate}%\nTenure: ${tenureYears} Years (${tenureYears * 12} months)`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      toast.success('Copied EMI summary to clipboard!');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Failed to copy summary.');
    }
  };

  return (
    <ToolLayout
      slug="/utility/emi-calculator"
      title="Home Loan, Car Loan & Personal Loan EMI Calculator"
      subtitle="Calculate exact monthly EMI repayments, interest payable, and total loan cost with visual amortization schedule."
      badgeText="Financial Tool"
    >
      <div className="space-y-6 text-[#242322]">
        {/* Controls & Inputs */}
        <div className="bg-white p-5 sm:p-6 rounded-[14px] border border-[#e6e3dd] shadow-md space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Loan Amount Slider */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-black uppercase text-[#474542]">
                <span>Loan Amount (Principal)</span>
                <span className="text-[#15803d] font-extrabold text-sm">₹{amount.toLocaleString('en-IN')}</span>
              </div>
              <input
                type="range"
                min="50000"
                max="20000000"
                step="50000"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                aria-label="Loan Amount Slider"
                className="w-full h-2 bg-[#e6e3dd] rounded-lg appearance-none cursor-pointer accent-[#c93b35]"
              />
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="w-full p-3 rounded-[12px] border border-[#d6d2ca] font-bold text-sm bg-[#faf9f7] focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>

            {/* Interest Rate Slider */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-black uppercase text-[#474542]">
                <span>Interest Rate (% P.A.)</span>
                <span className="text-[#15803d] font-extrabold text-sm">{rate}%</span>
              </div>
              <input
                type="range"
                min="1"
                max="30"
                step="0.1"
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                aria-label="Interest Rate Slider"
                className="w-full h-2 bg-[#e6e3dd] rounded-lg appearance-none cursor-pointer accent-[#c93b35]"
              />
              <input
                type="number"
                step="0.1"
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                className="w-full p-3 rounded-[12px] border border-[#d6d2ca] font-bold text-sm bg-[#faf9f7] focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>

            {/* Loan Tenure */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-black uppercase text-[#474542]">
                <span>Loan Tenure (Years)</span>
                <span className="text-[#15803d] font-extrabold text-sm">{tenureYears} Years</span>
              </div>
              <input
                type="range"
                min="1"
                max="30"
                step="1"
                value={tenureYears}
                onChange={(e) => setTenureYears(Number(e.target.value))}
                aria-label="Loan Tenure Slider"
                className="w-full h-2 bg-[#e6e3dd] rounded-lg appearance-none cursor-pointer accent-[#c93b35]"
              />
              <input
                type="number"
                value={tenureYears}
                onChange={(e) => setTenureYears(Number(e.target.value))}
                className="w-full p-3 rounded-[12px] border border-[#d6d2ca] font-bold text-sm bg-[#faf9f7] focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Results Card */}
        <div className="bg-[#1e1d1c] border border-[#353431] text-white p-6 sm:p-8 rounded-[14px] shadow-xl space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-[#353431]/60 pb-6">
            <div>
              <p className="text-xs font-black uppercase tracking-wider text-[#4ade80]">Monthly EMI Repayment</p>
              <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight mt-1">
                ₹{emiData.monthlyEMI.toLocaleString('en-IN')}<span className="text-sm font-semibold text-[#d6d3ce]">/mo</span>
              </h2>
            </div>

            <div className="flex gap-2">
              <button
                onClick={handleCopySummary}
                className="px-4 py-2.5 rounded-[12px] bg-[#2b2a28] hover:bg-[#3a3835] border border-[#45433f] text-white font-bold text-xs flex items-center gap-2 transition cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4 text-[#4ade80]" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Copied!' : 'Copy Summary'}
              </button>
              <button
                onClick={handleShareWhatsApp}
                className="px-4 py-2.5 rounded-[12px] bg-[#242322] hover:bg-[#141413] border border-[#45433f] text-white font-bold text-xs flex items-center gap-2 transition cursor-pointer"
              >
                <Share2 className="w-4 h-4" /> Share WhatsApp
              </button>
            </div>
          </div>

          {/* Breakdown Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-[#292826]/80 p-4 rounded-[12px] border border-[#353431]">
              <p className="text-xs font-bold text-[#d6d3ce]">Principal Loan Amount</p>
              <p className="text-xl font-black text-[#d6d3ce] mt-1">₹{emiData.principal.toLocaleString('en-IN')}</p>
            </div>
            <div className="bg-[#292826]/80 p-4 rounded-[12px] border border-[#353431]">
              <p className="text-xs font-bold text-[#d6d3ce]">Total Interest Payable</p>
              <p className="text-xl font-black text-[#fcd34d] mt-1">₹{emiData.totalInterest.toLocaleString('en-IN')}</p>
            </div>
            <div className="bg-[#292826]/80 p-4 rounded-[12px] border border-[#353431]">
              <p className="text-xs font-bold text-[#d6d3ce]">Total Payment (Principal + Interest)</p>
              <p className="text-xl font-black text-[#4ade80] mt-1">₹{emiData.totalPayment.toLocaleString('en-IN')}</p>
            </div>
          </div>
        </div>

        {/* Amortization Table */}
        <div className="bg-white p-5 sm:p-6 rounded-[14px] border border-[#e6e3dd] shadow-md space-y-4">
          <h3 className="text-lg font-black text-[#242322] flex items-center gap-2">
            <Calendar className="w-5 h-5 text-emerald-600" /> Yearly Loan Amortization Schedule
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-semibold text-[#474542] border-collapse">
              <thead>
                <tr className="bg-[#f5f4f1] border-b border-[#e6e3dd]">
                  <th className="p-3 font-black text-[#242322]">Year</th>
                  <th className="p-3 font-black text-[#242322]">Principal Paid</th>
                  <th className="p-3 font-black text-[#242322]">Interest Paid</th>
                  <th className="p-3 font-black text-[#242322]">Remaining Balance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e6e3dd]">
                {emiData.schedule.map((row) => (
                  <tr key={row.year} className="hover:bg-[#faf9f7]">
                    <td className="p-3 font-black">Year {row.year}</td>
                    <td className="p-3 text-[#15803d] font-bold">₹{row.principalPaid.toLocaleString('en-IN')}</td>
                    <td className="p-3 text-amber-700 font-bold">₹{row.interestPaid.toLocaleString('en-IN')}</td>
                    <td className="p-3 font-bold text-[#242322]">₹{row.balance.toLocaleString('en-IN')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </ToolLayout>
  );
}
