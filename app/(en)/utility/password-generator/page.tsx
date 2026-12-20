'use client';

import { useEffect, useMemo, useState } from 'react';
import { ToolLayout } from '@/components/ToolLayout';
import { generatePassword, evaluatePasswordStrength } from '@/lib/password-engine';
import { toast } from 'sonner';
import { Check, Copy, Eye, EyeOff, KeyRound, RefreshCw, ShieldCheck, Sliders } from 'lucide-react';

export default function PasswordGeneratorPage() {
  const [mode, setMode] = useState<'password' | 'passphrase'>('password');
  const [length, setLength] = useState<number>(16);
  const [wordCount, setWordCount] = useState<number>(4);
  const [includeUppercase, setIncludeUppercase] = useState<boolean>(true);
  const [includeLowercase, setIncludeLowercase] = useState<boolean>(true);
  const [includeNumbers, setIncludeNumbers] = useState<boolean>(true);
  const [includeSymbols, setIncludeSymbols] = useState<boolean>(true);
  const [excludeSimilar, setExcludeSimilar] = useState<boolean>(false);
  const [password, setPassword] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(true);
  const [copied, setCopied] = useState<boolean>(false);

  const regenerate = () => {
    setPassword(
      generatePassword({
        length,
        wordCount,
        includeUppercase,
        includeLowercase,
        includeNumbers,
        includeSymbols,
        excludeSimilar,
        mode,
      })
    );
  };

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setPassword(
        generatePassword({
          length,
          wordCount,
          includeUppercase,
          includeLowercase,
          includeNumbers,
          includeSymbols,
          excludeSimilar,
          mode,
        })
      );
    });
    return () => cancelAnimationFrame(id);
  }, [length, wordCount, includeUppercase, includeLowercase, includeNumbers, includeSymbols, excludeSimilar, mode]);

  const strength = useMemo(() => evaluatePasswordStrength(password), [password]);

  const handleCopy = async () => {
    if (!password) return;
    try {
      await navigator.clipboard.writeText(password);
      setCopied(true);
      toast.success('Password copied to clipboard.');
      setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error('Clipboard copy blocked by browser. Select and copy manually.');
    }
  };

  return (
    <ToolLayout
      slug="/utility/password-generator"
      title="Strong Password Generator"
      subtitle="Generate cryptographically random passwords or memorable word passphrases locally using Web Crypto in your browser."
    >
      <div className="space-y-6">
        <div className="fz-pill-group inline-flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setMode('password')}
            className={`fz-pill ${mode === 'password' ? 'active' : ''}`}
          >
            <KeyRound className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Random Password</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('passphrase')}
            className={`fz-pill ${mode === 'passphrase' ? 'active' : ''}`}
          >
            <Sliders className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Word Passphrase</span>
          </button>
        </div>

        <div className="p-5 sm:p-6 rounded-[18px] bg-[#101e38] text-white space-y-4 border border-[#2e415f]">
          <div className="flex items-center justify-between gap-2 text-xs text-[#c3cfe2]">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#34d399]">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              Generated locally with Web Crypto
            </span>
            <span className="font-mono">{strength.entropyBits} bits entropy</span>
          </div>

          <div className="flex items-center gap-2 bg-[#192b49] border border-[#2e415f] rounded-[12px] px-4 py-3">
            <input
              type={showPassword ? 'text' : 'password'}
              readOnly
              aria-label="Generated password"
              value={password}
              className="flex-1 bg-transparent font-mono text-base sm:text-xl text-white outline-none min-w-0"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="p-2 rounded-[8px] text-[#c3cfe2] hover:text-white hover:bg-white/10 cursor-pointer"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={regenerate}
              aria-label="Generate new password"
              className="p-2 rounded-[8px] text-[#c3cfe2] hover:text-white hover:bg-white/10 cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-1.5">
            <div className="h-2 w-full rounded-full bg-[#192b49] overflow-hidden">
              <div
                className="h-full transition-all duration-200 rounded-full"
                style={{
                  width: `${Math.max(15, ((strength.score + 1) / 5) * 100)}%`,
                  backgroundColor: strength.barColor,
                }}
              />
            </div>
            <div className="flex items-center justify-between text-xs text-[#c3cfe2]">
              <span>Strength: <strong className="text-white">{strength.label}</strong></span>
              <span>Estimated offline crack time (10B/s): {strength.timeToCrack}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <button type="button" onClick={handleCopy} className="fz-btn-primary flex-1">
              {copied ? <Check className="w-4 h-4" aria-hidden="true" /> : <Copy className="w-4 h-4" aria-hidden="true" />}
              <span>{copied ? 'Copied' : 'Copy Password'}</span>
            </button>
            <button
              type="button"
              onClick={regenerate}
              className="fz-btn-secondary !bg-[#192b49] !text-white !border-[#2e415f] hover:!bg-[#24395e]"
            >
              <RefreshCw className="w-4 h-4" aria-hidden="true" />
              <span>Regenerate</span>
            </button>
          </div>
        </div>

        {mode === 'password' ? (
          <div className="p-5 rounded-[16px] bg-[#f7f9fd] border border-[#dfe6f1] space-y-5">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm font-semibold text-[#142440]">
                <label htmlFor="pwd-length">Password Length</label>
                <span className="font-mono text-[#205ded]">{length} characters</span>
              </div>
              <input
                id="pwd-length"
                type="range"
                min={8}
                max={64}
                value={length}
                onChange={(e) => setLength(Number(e.target.value))}
                className="w-full cursor-pointer"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-sm text-[#142440]">
              <label className="flex items-center gap-2.5 p-3 rounded-[10px] bg-white border border-[#dfe6f1] cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeUppercase}
                  onChange={(e) => setIncludeUppercase(e.target.checked)}
                />
                <span>Uppercase (A–Z)</span>
              </label>
              <label className="flex items-center gap-2.5 p-3 rounded-[10px] bg-white border border-[#dfe6f1] cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeLowercase}
                  onChange={(e) => setIncludeLowercase(e.target.checked)}
                />
                <span>Lowercase (a–z)</span>
              </label>
              <label className="flex items-center gap-2.5 p-3 rounded-[10px] bg-white border border-[#dfe6f1] cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeNumbers}
                  onChange={(e) => setIncludeNumbers(e.target.checked)}
                />
                <span>Numbers (0–9)</span>
              </label>
              <label className="flex items-center gap-2.5 p-3 rounded-[10px] bg-white border border-[#dfe6f1] cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeSymbols}
                  onChange={(e) => setIncludeSymbols(e.target.checked)}
                />
                <span>Symbols (!@#$...)</span>
              </label>
              <label className="flex items-center gap-2.5 p-3 rounded-[10px] bg-white border border-[#dfe6f1] cursor-pointer sm:col-span-2 lg:col-span-2">
                <input
                  type="checkbox"
                  checked={excludeSimilar}
                  onChange={(e) => setExcludeSimilar(e.target.checked)}
                />
                <span>Exclude look-alike characters (I, O, l, 0, 1)</span>
              </label>
            </div>
          </div>
        ) : (
          <div className="p-5 rounded-[16px] bg-[#f7f9fd] border border-[#dfe6f1] space-y-3">
            <div className="flex items-center justify-between text-sm font-semibold text-[#142440]">
              <label htmlFor="phrase-words">Word Count</label>
              <span className="font-mono text-[#205ded]">{wordCount} words</span>
            </div>
            <input
              id="phrase-words"
              type="range"
              min={3}
              max={10}
              value={wordCount}
              onChange={(e) => setWordCount(Number(e.target.value))}
              className="w-full cursor-pointer"
            />
            <p className="text-xs text-[#40526e]">
              Passphrases join random dictionary words with hyphens (e.g. 5–6 words gives strong security while staying easy to type).
            </p>
          </div>
        )}
      </div>
    </ToolLayout>
  );
}
