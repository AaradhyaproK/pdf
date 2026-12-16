'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { ToolLayout } from '@/components/ToolLayout';
import { calculateGST } from '@/lib/utility-engine';
import { toast } from 'sonner';
import { Receipt, Percent, Share2, Copy, Check, ShieldCheck, Truck, ExternalLink, ArrowRight } from 'lucide-react';

export default function GSTCalculatorPage() {
  const [amount, setAmount] = useState(10000);
  const [rate, setRate] = useState(18);
  const [isInclusive, setIsInclusive] = useState(false);
  const [copied, setCopied] = useState(false);

  const gstData = useMemo(() => {
    return calculateGST(amount, rate, isInclusive);
  }, [amount, rate, isInclusive]);

  const handleShareWhatsApp = () => {
    const msg = `🧾 GST Calculation Details:\nBase Net Price = ₹${gstData.netAmount.toLocaleString('en-IN')}\nGST Rate = ${rate}%\nGST Tax Amount = ₹${gstData.gstAmount.toLocaleString('en-IN')} (CGST ₹${gstData.cgst} + SGST ₹${gstData.sgst})\nTotal Gross Price = ₹${gstData.totalAmount.toLocaleString('en-IN')}\nCalculate GST at FileZenith: https://www.filezenith.com/utility/gst-calculator`;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const handleCopySummary = async () => {
    const text = `GST Breakup:\nNet Amount: ₹${gstData.netAmount.toLocaleString('en-IN')}\nGST Rate: ${rate}%\nGST Tax Amount: ₹${gstData.gstAmount.toLocaleString('en-IN')}\nCGST (Half): ₹${gstData.cgst.toLocaleString('en-IN')}\nSGST (Half): ₹${gstData.sgst.toLocaleString('en-IN')}\nTotal Gross Amount: ₹${gstData.totalAmount.toLocaleString('en-IN')}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      toast.success('Copied GST breakup!');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Failed to copy.');
    }
  };

  return (
    <ToolLayout
      slug="/utility/gst-calculator"
      title="GST Tax Calculator (Add GST or Remove GST Tax)"
      subtitle="Calculate GST online free for 5%, 12%, 18%, and 28% slab rates with CGST and SGST split."
      badgeText="B2B Tax Tool"
    >
      <div className="space-y-6 text-[#242322]">
        {/* Controls */}
        <div className="bg-white p-5 sm:p-6 rounded-[14px] border border-[#e6e3dd] shadow-md space-y-4">
          <div className="flex bg-[#f5f4f1] p-1.5 rounded-[12px] gap-2 max-w-md">
            <button
              onClick={() => setIsInclusive(false)}
              className={`flex-1 py-2.5 rounded-xl font-black text-xs transition ${!isInclusive ? 'bg-white text-[#15803d] shadow-sm' : 'text-[#474542] hover:text-[#242322]'}`}
            >
              Add GST (Exclusive)
            </button>
            <button
              onClick={() => setIsInclusive(true)}
              className={`flex-1 py-2.5 rounded-xl font-black text-xs transition ${isInclusive ? 'bg-white text-[#15803d] shadow-sm' : 'text-[#474542] hover:text-[#242322]'}`}
            >
              Remove GST (Inclusive)
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-[#474542]">Amount (₹)</label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="w-full p-3.5 rounded-[12px] border border-[#d6d2ca] bg-[#faf9f7] font-black text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-[#474542]">GST Slab Rate (%)</label>
              <div className="flex gap-2">
                {[5, 12, 18, 28].map((s) => (
                  <button
                    key={s}
                    onClick={() => setRate(s)}
                    className={`flex-1 py-3 rounded-[12px] font-black text-xs border transition ${rate === s ? 'bg-[#242322] text-white border-emerald-600' : 'bg-[#faf9f7] text-[#474542] border-[#d6d2ca] hover:bg-[#f5f4f1]'}`}
                  >
                    {s}%
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* GST Output Cards */}
        <div className="bg-[#1e1d1c] border border-[#353431] text-white p-6 sm:p-8 rounded-[14px] shadow-xl space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-[#353431]/60 pb-6">
            <div>
              <p className="text-xs font-black uppercase tracking-wider text-[#4ade80]">Total Gross Amount (Including GST)</p>
              <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight mt-1">
                ₹{gstData.totalAmount.toLocaleString('en-IN')}
              </h2>
            </div>

            <div className="flex gap-2">
              <button
                onClick={handleCopySummary}
                className="px-4 py-2.5 rounded-[12px] bg-[#2b2a28] hover:bg-[#3a3835] border border-[#45433f] text-white font-bold text-xs flex items-center gap-2 transition cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4 text-[#4ade80]" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Copied!' : 'Copy GST Breakup'}
              </button>
              <button
                onClick={handleShareWhatsApp}
                className="px-4 py-2.5 rounded-[12px] bg-[#242322] hover:bg-[#141413] border border-[#45433f] text-white font-bold text-xs flex items-center gap-2 transition cursor-pointer"
              >
                <Share2 className="w-4 h-4" /> Share WhatsApp
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-[#292826]/80 p-4 rounded-[12px] border border-[#353431]">
              <p className="text-xs font-bold text-[#d6d3ce]">Net Amount (Pre-Tax)</p>
              <p className="text-xl font-black text-white mt-1">₹{gstData.netAmount.toLocaleString('en-IN')}</p>
            </div>
            <div className="bg-[#292826]/80 p-4 rounded-[12px] border border-[#353431]">
              <p className="text-xs font-bold text-[#d6d3ce]">CGST ({rate / 2}%)</p>
              <p className="text-xl font-black text-[#fcd34d] mt-1">₹{gstData.cgst.toLocaleString('en-IN')}</p>
            </div>
            <div className="bg-[#292826]/80 p-4 rounded-[12px] border border-[#353431]">
              <p className="text-xs font-bold text-[#d6d3ce]">SGST ({rate / 2}%)</p>
              <p className="text-xl font-black text-[#fcd34d] mt-1">₹{gstData.sgst.toLocaleString('en-IN')}</p>
            </div>
          </div>
        </div>

        {/* E-Way Bill Compliance Banner */}
        <div className={`p-5 rounded-[14px] border transition-all ${
          gstData.totalAmount >= 50000
            ? 'bg-amber-50 border-amber-300 text-amber-950 shadow-sm'
            : 'bg-white border-[#e6e3dd] text-[#242322]'
        }`}>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className={`p-2.5 rounded-[12px] shrink-0 ${
                gstData.totalAmount >= 50000 ? 'bg-amber-100 text-amber-800' : 'bg-[#f5f4f1] text-[#474542]'
              }`}>
                <Truck className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-extrabold text-sm sm:text-base">
                    {gstData.totalAmount >= 50000
                      ? 'E-Way Bill Mandatory (Value Exceeds ₹50,000)'
                      : 'GST E-Way Bill Rule 138 (₹50,000 Threshold)'}
                  </h3>
                  {gstData.totalAmount >= 50000 && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase bg-amber-200 text-amber-900">
                      Required
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#474542] mt-1 max-w-2xl leading-relaxed">
                  {gstData.totalAmount >= 50000
                    ? `Your consignment total is ₹${gstData.totalAmount.toLocaleString('en-IN')}. Under GST rules, inter-state movement of goods exceeding ₹50,000 requires generating Part A & Part B on ewaybillgst.gov.in before physical dispatch.`
                    : 'Moving goods across state lines? Any consignment valued above ₹50,000 requires generating an electronic E-Way bill with Part A invoice data and Part B vehicle details.'}
                </p>
              </div>
            </div>

            <Link
              href="/utility/invoice-generator"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[12px] bg-[#1e1d1c] hover:bg-[#141413] text-white font-bold text-xs shrink-0 transition"
            >
              <span>Create GST PDF Invoice</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </ToolLayout>
  );
}
