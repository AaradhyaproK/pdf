'use client';

import { useState, useMemo } from 'react';
import { ToolLayout } from '@/components/ToolLayout';
import { calculateTakeHomeSalary } from '@/lib/utility-engine';
import { toast } from 'sonner';
import { Briefcase, IndianRupee, Share2, Copy, Check, ShieldCheck } from 'lucide-react';

export default function SalaryCalculatorPage() {
  const [ctc, setCtc] = useState(1200000);
  const [bonus, setBonus] = useState(100000);
  const [pfOpted, setPfOpted] = useState(true);
  const [copied, setCopied] = useState(false);

  const salaryData = useMemo(() => {
    return calculateTakeHomeSalary(ctc, bonus, pfOpted);
  }, [ctc, bonus, pfOpted]);

  const handleShareWhatsApp = () => {
    const msg = `💼 Salary Breakup: CTC = ₹${ctc.toLocaleString('en-IN')}/yr | Estimated Monthly Take-Home = ₹${salaryData.monthlyTakeHome.toLocaleString('en-IN')}/mo after EPF (₹${salaryData.monthlyPFEmployee}), PT (₹${salaryData.monthlyProfessionalTax}), & TDS (₹${salaryData.monthlyEstTDS}). Calculate your salary in-hand at FileZenith: https://www.filezenith.com/utility/salary-calculator`;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const handleCopySummary = async () => {
    const text = `CTC to In-Hand Salary Breakup:\nAnnual CTC: ₹${ctc.toLocaleString('en-IN')}\nMonthly Take-Home: ₹${salaryData.monthlyTakeHome.toLocaleString('en-IN')}\nMonthly Gross: ₹${salaryData.monthlyGross.toLocaleString('en-IN')}\nMonthly Employee PF: ₹${salaryData.monthlyPFEmployee.toLocaleString('en-IN')}\nMonthly Professional Tax: ₹${salaryData.monthlyProfessionalTax.toLocaleString('en-IN')}\nEstimated Monthly TDS: ₹${salaryData.monthlyEstTDS.toLocaleString('en-IN')}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      toast.success('Copied salary breakdown to clipboard!');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Failed to copy.');
    }
  };

  return (
    <ToolLayout
      slug="/utility/salary-calculator"
      title="CTC to In-Hand Take-Home Salary Calculator"
      subtitle="Calculate monthly in-hand salary credited to your bank account after EPF, Professional Tax, and TDS deductions."
      badgeText="Salary Tool"
    >
      <div className="space-y-6 text-[#242322]">
        {/* Input Form */}
        <div className="bg-white p-5 sm:p-6 rounded-[14px] border border-[#e6e3dd] shadow-md space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-[#474542]">Annual CTC (Package Offer Amount)</label>
              <input
                type="number"
                value={ctc}
                onChange={(e) => setCtc(Number(e.target.value))}
                className="w-full p-3.5 rounded-[12px] border border-[#d6d2ca] bg-[#faf9f7] font-black text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-[#474542]">Annual Variable Bonus / Incentive</label>
              <input
                type="number"
                value={bonus}
                onChange={(e) => setBonus(Number(e.target.value))}
                className="w-full p-3.5 rounded-[12px] border border-[#d6d2ca] bg-[#faf9f7] font-black text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 pt-2">
            <input
              type="checkbox"
              id="pfOpt"
              checked={pfOpted}
              onChange={(e) => setPfOpted(e.target.checked)}
              className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 cursor-pointer"
            />
            <label htmlFor="pfOpt" className="text-xs font-bold text-[#474542] cursor-pointer">
              Deduct Employee Provident Fund (EPF 12% of Basic)
            </label>
          </div>
        </div>

        {/* Monthly Credit Card */}
        <div className="bg-[#1e1d1c] border border-[#353431] text-white p-6 sm:p-8 rounded-[14px] shadow-xl space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-emerald-800/50 pb-6">
            <div>
              <p className="text-xs font-black uppercase tracking-wider text-[#4ade80]">Estimated Monthly In-Hand Salary</p>
              <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight mt-1">
                ₹{salaryData.monthlyTakeHome.toLocaleString('en-IN')}<span className="text-sm font-semibold text-[#d6d3ce]">/mo</span>
              </h2>
            </div>

            <div className="flex gap-2">
              <button
                onClick={handleCopySummary}
                className="px-4 py-2.5 rounded-[12px] bg-[#2b2a28] hover:bg-[#3a3835] border border-[#45433f] text-white font-bold text-xs flex items-center gap-2 transition cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4 text-[#4ade80]" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Copied!' : 'Copy Breakup'}
              </button>
              <button
                onClick={handleShareWhatsApp}
                className="px-4 py-2.5 rounded-[12px] bg-[#242322] hover:bg-[#141413] border border-[#45433f] text-white font-bold text-xs flex items-center gap-2 transition cursor-pointer"
              >
                <Share2 className="w-4 h-4" /> Share WhatsApp
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-[#292826]/80 p-4 rounded-[12px] border border-[#353431]">
              <p className="text-xs font-bold text-[#d6d3ce]">Monthly Gross</p>
              <p className="text-lg font-black text-white mt-1">₹{salaryData.monthlyGross.toLocaleString('en-IN')}</p>
            </div>
            <div className="bg-[#292826]/80 p-4 rounded-[12px] border border-[#353431]">
              <p className="text-xs font-bold text-[#d6d3ce]">EPF Deduction</p>
              <p className="text-lg font-black text-[#fcd34d] mt-1">₹{salaryData.monthlyPFEmployee.toLocaleString('en-IN')}</p>
            </div>
            <div className="bg-[#292826]/80 p-4 rounded-[12px] border border-[#353431]">
              <p className="text-xs font-bold text-[#d6d3ce]">Professional Tax</p>
              <p className="text-lg font-black text-[#fcd34d] mt-1">₹{salaryData.monthlyProfessionalTax.toLocaleString('en-IN')}</p>
            </div>
            <div className="bg-[#292826]/80 p-4 rounded-[12px] border border-[#353431]">
              <p className="text-xs font-bold text-[#d6d3ce]">Est. Monthly TDS</p>
              <p className="text-lg font-black text-[#fca5a5] mt-1">₹{salaryData.monthlyEstTDS.toLocaleString('en-IN')}</p>
            </div>
          </div>
        </div>
      </div>
    </ToolLayout>
  );
}
