'use client';

import { triggerBrowserDownload } from '@/lib/download-helper';
import { useState, useMemo, useEffect } from 'react';
import { ToolLayout } from '@/components/ToolLayout';
import { calculateDetailedAge } from '@/lib/utility-engine';
import { toast } from 'sonner';
import { Heart, Sparkles, Share2, Copy, Download, Gift, Star, Sun, Activity, Check } from 'lucide-react';

export default function AgeCalculatorPage() {
  const [birthDate, setBirthDate] = useState('2000-01-01');
  const [targetDate, setTargetDate] = useState(
    new Date().toISOString().split('T')[0]
  );

  const [copied, setCopied] = useState(false);
  const [liveSeconds, setLiveSeconds] = useState(0);

  // Live ticking counter
  useEffect(() => {
    const timer = setInterval(() => {
      setLiveSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const ageData = useMemo(() => {
    return calculateDetailedAge(birthDate, targetDate);
  }, [birthDate, targetDate, liveSeconds]);

  const handleShareWhatsApp = () => {
    if (!ageData) return;
    const msg = `🎉 Age Summary: I am ${ageData.years} Years, ${ageData.months} Months, and ${ageData.days} Days old! Total days lived: ${ageData.totalDays.toLocaleString()} days. Zodiac: ${ageData.zodiacSymbol} ${ageData.zodiacSign}. Calculate your exact age at FileZenith: https://www.filezenith.com/utility/age-calculator`;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const summary = ageData ? `Date of birth: ${birthDate}\nAge as of: ${targetDate}\nExact age: ${ageData.years} Years, ${ageData.months} Months, ${ageData.days} Days\nTotal Days: ${ageData.totalDays.toLocaleString()}\nBorn on: ${ageData.dayOfWeekBorn}\nZodiac: ${ageData.zodiacSymbol} ${ageData.zodiacSign} (${ageData.chineseZodiac})\nNext Birthday: In ${ageData.nextBirthday.months}M ${ageData.nextBirthday.days}D (${ageData.nextBirthday.dayOfWeek})` : '';

  const handleCopySummary = async () => {
    if (!ageData) return;
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      toast.success('Copied age summary to clipboard!');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Failed to copy.');
    }
  };

  return (
    <ToolLayout
      slug="/utility/age-calculator"
      title="Age calculator"
      subtitle="Calculate age on any date, check the next birthday and save a summary."
    >
      <div className="space-y-6 pb-24 md:pb-6 text-[#242322]">
        {/* Date Selector Inputs */}
        <div className="bg-white p-5 sm:p-6 rounded-[14px] border border-[#e6e3dd] shadow-md space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-black uppercase tracking-wider text-[#474542]">
                Date of Birth (DOB)
              </label>
              <div className="relative">
                <input
                  type="date" aria-label="Date of birth"
                  value={birthDate}
                  onChange={(e) => setBirthDate(e.target.value)}
                  className="w-full p-3.5 rounded-[12px] border border-[#d6d2ca] bg-[#faf9f7] text-[#242322] font-bold text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-2xs"
                />
              </div>
            </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-black uppercase tracking-wider text-[#474542]">
                    Age at Date / Exam Cut-Off
                  </label>
                  <button
                    type="button"
                    onClick={() => setTargetDate(new Date().toISOString().split('T')[0])}
                    className="text-[11px] font-bold text-blue-600 hover:text-blue-700 underline cursor-pointer"
                  >
                    Reset to Today
                  </button>
                </div>
                <div className="relative">
                  <input
                    type="date" aria-label="Calculate age on"
                    value={targetDate}
                    onChange={(e) => setTargetDate(e.target.value)}
                    className="w-full p-3.5 rounded-[12px] border border-[#d6d2ca] bg-[#faf9f7] text-[#242322] font-bold text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-2xs"
                  />
                </div>
              </div>
            </div>

            {/* Target Date Quick Selectors */}
            <div className="pt-2 border-t border-[#e6e3dd] space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-black text-blue-600 uppercase flex items-center gap-1">
                  Target Date Presets:
                </span>
                {[
                  { label: 'Today', date: new Date().toISOString().split('T')[0] },
                  { label: 'Jan 1, 2027', date: '2027-01-01' },
                  { label: 'Jul 1, 2027', date: '2027-07-01' },
                  { label: 'Jan 1, 2026', date: '2026-01-01' },
                  { label: 'Aug 1, 2026', date: '2026-08-01' },
                ].map((preset, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setTargetDate(preset.date)}
                    className={`px-2.5 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      targetDate === preset.date
                        ? 'bg-blue-600 text-white shadow-xs'
                        : 'bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              {/* Quick DOB Preset Buttons */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="text-[11px] font-black text-[#5c5955] uppercase">DOB Presets:</span>
                {[
                  { label: 'Born in 2000', dob: '2000-01-01' },
                  { label: 'Born in 1998', dob: '1998-05-12' },
                  { label: 'Born in 1995', dob: '1995-06-15' },
                  { label: 'Born in 1993', dob: '1993-11-20' },
                  { label: 'Born in 2004', dob: '2004-03-10' },
                ].map((p, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setBirthDate(p.dob)}
                    className="px-2.5 py-1 rounded-xl bg-[#f5f4f1] hover:bg-[#e6e3dd] text-[#242322] text-xs font-bold transition-all cursor-pointer"
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

        {ageData && (
          <>
            {/* Main Primary Age Card */}
            <div className="p-6 sm:p-8 rounded-[14px] bg-[#142440] border border-[#233d69] text-white shadow-xl space-y-6 relative overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-1">
                  <span className="text-xs font-black uppercase tracking-wider text-blue-100 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-amber-300" /> Age on {targetDate}
                  </span>
                  <div className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
                    {ageData.years} <span className="text-xl sm:text-2xl font-bold text-blue-100">Years</span>{' '}
                    {ageData.months} <span className="text-xl sm:text-2xl font-bold text-blue-100">Months</span>{' '}
                    {ageData.days} <span className="text-xl sm:text-2xl font-bold text-blue-100">Days</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button type="button" className="fz-btn-primary" onClick={() =>
                    triggerBrowserDownload(new Blob([summary], { type: 'text/plain;charset=utf-8' }), 'age-summary.txt')}>
                    <Download size={17} />Download TXT
                  </button>
                  <button
                    type="button"
                    onClick={handleShareWhatsApp}
                    className="px-4 py-2.5 rounded-[12px] bg-emerald-500 hover:bg-[#242322] text-white font-extrabold text-xs flex items-center gap-2 shadow-md transition-all cursor-pointer active:scale-95"
                  >
                    <Share2 className="w-4 h-4" />
                    <span>WhatsApp</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="px-4 py-2.5 rounded-[12px] bg-white/20 hover:bg-white/30 backdrop-blur-md text-white font-extrabold text-xs flex items-center gap-2 border border-white/30 transition-all cursor-pointer active:scale-95"
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    <span>{copied ? 'Copied!' : 'Copy'}</span>
                  </button>
                </div>
              </div>

              {/* Next Birthday Banner */}
              <div className="p-4 rounded-[12px] bg-white/15 backdrop-blur-md border border-white/20 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm font-extrabold">
                <div className="flex items-center gap-2">
                  <Gift className="w-5 h-5 text-amber-300" />
                  <span>
                    Next Birthday in:{' '}
                    <strong className="text-amber-300 font-black">
                      {ageData.nextBirthday.months} Months, {ageData.nextBirthday.days} Days
                    </strong>{' '}
                    ({ageData.nextBirthday.daysTotal} days total)
                  </span>
                </div>
                <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-black">
                  Day: {ageData.nextBirthday.dayOfWeek}
                </span>
              </div>

              {/* Age Milestone Verification Bar */}
              <div className="bg-white/10 backdrop-blur-md rounded-[12px] p-4 border border-white/20 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                    Age Brackets on Selected Date
                  </span>
                  <span className="text-[11px] font-bold text-white/90">
                    Exact Age: {ageData.years}Y {ageData.months}M {ageData.days}D
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-bold">
                  {[
                    { bracket: 'Legal Adult', range: '18+ Years', met: ageData.years >= 18 },
                    { bracket: 'Undergrad Cutoff', range: '17–25 Y', met: ageData.years >= 17 && ageData.years <= 25 },
                    { bracket: 'Early Career', range: '21–30 Y', met: ageData.years >= 21 && ageData.years <= 30 },
                    { bracket: 'Senior Benefit', range: '60+ Years', met: ageData.years >= 60 },
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className={`p-2.5 rounded-xl border flex flex-col justify-between ${
                        item.met
                          ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-100'
                          : 'bg-blue-900/30 border-blue-400/30 text-blue-200'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-black text-white">{item.bracket}</span>
                        <span>{item.met ? 'Yes' : 'No'}</span>
                      </div>
                      <div className="text-[10px] opacity-80 mt-1">Range: {item.range}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Grid of Detailed Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
              <div className="bg-white p-4 rounded-[12px] border border-[#e6e3dd] shadow-2xs space-y-1">
                <div className="text-[11px] font-black uppercase text-[#5c5955]">Total Months Lived</div>
                <div className="text-xl sm:text-2xl font-black text-[#242322]">{ageData.totalMonths.toLocaleString()}</div>
                <div className="text-[10px] text-[#5c5955] font-semibold">Months</div>
              </div>

              <div className="bg-white p-4 rounded-[12px] border border-[#e6e3dd] shadow-2xs space-y-1">
                <div className="text-[11px] font-black uppercase text-[#5c5955]">Total Weeks Lived</div>
                <div className="text-xl sm:text-2xl font-black text-[#242322]">{ageData.totalWeeks.toLocaleString()}</div>
                <div className="text-[10px] text-[#5c5955] font-semibold">Weeks</div>
              </div>

              <div className="bg-white p-4 rounded-[12px] border border-[#e6e3dd] shadow-2xs space-y-1">
                <div className="text-[11px] font-black uppercase text-[#5c5955]">Total Days Lived</div>
                <div className="text-xl sm:text-2xl font-black text-blue-600">{ageData.totalDays.toLocaleString()}</div>
                <div className="text-[10px] text-[#5c5955] font-semibold">Days</div>
              </div>

              <div className="bg-white p-4 rounded-[12px] border border-[#e6e3dd] shadow-2xs space-y-1">
                <div className="text-[11px] font-black uppercase text-[#5c5955]">Total Hours</div>
                <div className="text-xl sm:text-2xl font-black text-[#b8322c]">{ageData.totalHours.toLocaleString()}</div>
                <div className="text-[10px] text-[#5c5955] font-semibold">Hours</div>
              </div>
            </div>

            {/* Astrology & Life Milestones */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Astrology & Birth Info */}
              <div className="bg-white p-5 rounded-[14px] border border-[#e6e3dd] shadow-md space-y-4">
                <h3 className="text-xs font-black uppercase tracking-wider text-[#242322] flex items-center gap-2">
                  <Star className="w-4 h-4 text-amber-500" /> Astrology & Birth Details
                </h3>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3 bg-[#faf9f7] rounded-[12px] border border-[#e6e3dd]">
                    <span className="text-[10px] font-bold text-[#5c5955] block">Zodiac Sign</span>
                    <span className="text-base font-black text-[#242322]">{ageData.zodiacSymbol} {ageData.zodiacSign}</span>
                  </div>
                  <div className="p-3 bg-[#faf9f7] rounded-[12px] border border-[#e6e3dd]">
                    <span className="text-[10px] font-bold text-[#5c5955] block">Chinese Zodiac</span>
                    <span className="text-base font-black text-[#242322]">{ageData.chineseZodiac}</span>
                  </div>
                  <div className="p-3 bg-[#faf9f7] rounded-[12px] border border-[#e6e3dd] col-span-2">
                    <span className="text-[10px] font-bold text-[#5c5955] block">Day of the Week You Were Born</span>
                    <span className="text-sm font-black text-blue-600">{ageData.dayOfWeekBorn}</span>
                  </div>
                </div>
              </div>

              {/* Life Milestone Estimates */}
              <div className="bg-white p-5 rounded-[14px] border border-[#e6e3dd] shadow-md space-y-4">
                <h3 className="text-xs font-black uppercase tracking-wider text-[#242322] flex items-center gap-2">
                  <Activity className="w-4 h-4 text-blue-600" /> Life Stats & Milestones
                </h3>

                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between p-2.5 bg-blue-50/50 rounded-xl border border-blue-100">
                    <span className="font-bold text-[#474542] flex items-center gap-1.5">
                      <Heart className="w-3.5 h-3.5 text-blue-600" /> Estimated Heartbeats:
                    </span>
                    <strong className="font-black text-blue-700">{ageData.milestones.heartbeats}</strong>
                  </div>

                  <div className="flex items-center justify-between p-2.5 bg-[#f5f4f1] rounded-xl border border-[#e6e3dd]">
                    <span className="font-bold text-[#474542] flex items-center gap-1.5">
                      <Sun className="w-3.5 h-3.5 text-[#242322]" /> Total Sleep Years:
                    </span>
                    <strong className="font-black text-[#242322]">~{ageData.milestones.sleepYears} Years</strong>
                  </div>

                  <div className="flex items-center justify-between p-2.5 bg-[#f0fdf4] rounded-xl border border-[#bbf7d0]">
                    <span className="font-bold text-[#474542]">Days to Age {ageData.milestones.nextBigAge}:</span>
                    <strong className="font-black text-[#15803d]">{ageData.milestones.daysToNextBigAge} Days</strong>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </ToolLayout>
  );
}
