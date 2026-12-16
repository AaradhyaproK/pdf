'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { ToolLayout } from '@/components/ToolLayout';
import { RandomSuiteNav } from '@/components/RandomSuiteNav';
import { toast } from 'sonner';
import confetti from 'canvas-confetti';
import {
  RotateCcw,
  Shuffle,
  Trash2,
  Volume2,
  VolumeX,
  Trophy,
  Maximize,
  Minimize,
  Users,
  X,
  Sparkles,
  UserCheck,
  Sun,
  Moon,
} from 'lucide-react';

const COLORS = [
  '#ec4899', // pink-500
  '#8b5cf6', // violet-500
  '#3b82f6', // blue-500
  '#10b981', // emerald-500
  '#f59e0b', // amber-500
  '#ef4444', // red-500
  '#06b6d4', // cyan-500
  '#6366f1', // indigo-500
];

export default function SpinTheWheelPage() {
  const [namesText, setNamesText] = useState('Alice\nBob\nCharlie\nDiana\nEvan\nFiona\nGeorge\nHannah');
  const [names, setNames] = useState<string[]>([]);
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [winner, setWinner] = useState<string | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [fsTheme, setFsTheme] = useState<'day' | 'night'>('day');
  const [isEntriesOpenOnMobile, setIsEntriesOpenOnMobile] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tickAudio = useRef<HTMLAudioElement | null>(null);
  const winAudio = useRef<HTMLAudioElement | null>(null);

  // Web Audio fallback for offline PWA tick & win sounds
  const playSynthTick = useCallback(() => {
    if (!soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(800, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(300, ctx.currentTime + 0.04);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.04);
    } catch {
      // Ignore
    }
  }, [soundEnabled]);

  const playSynthWin = useCallback(() => {
    if (!soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const freqs = [523.25, 659.25, 783.99, 1046.5];
      freqs.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.12, ctx.currentTime + idx * 0.1);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.1 + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + idx * 0.1);
        osc.stop(ctx.currentTime + idx * 0.1 + 0.4);
      });
    } catch {
      // Ignore
    }
  }, [soundEnabled]);

  const playTick = useCallback(() => {
    if (!soundEnabled) return;
    try {
      if (tickAudio.current) {
        tickAudio.current.currentTime = 0;
        tickAudio.current.play().catch(() => playSynthTick());
      } else {
        playSynthTick();
      }
    } catch {
      playSynthTick();
    }
  }, [soundEnabled, playSynthTick]);

  const playWin = useCallback(() => {
    if (!soundEnabled) return;
    try {
      if (winAudio.current) {
        winAudio.current.currentTime = 0;
        winAudio.current.play().catch(() => playSynthWin());
      } else {
        playSynthWin();
      }
    } catch {
      playSynthWin();
    }
  }, [soundEnabled, playSynthWin]);

  const updateNames = (text: string) => {
    const parsed = text
      .split('\n')
      .map((n) => n.trim())
      .filter((n) => n.length > 0);
    setNames(parsed.length > 0 ? parsed : ['Add names']);
  };

  useEffect(() => {
    tickAudio.current = new Audio('https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3');
    winAudio.current = new Audio('https://assets.mixkit.co/active_storage/sfx/2000/2000-preview.mp3');
    updateNames(namesText);

    const handleFullscreenChange = () => {
      const isNativeFs = !!document.fullscreenElement || !!(document as any).webkitFullscreenElement;
      if (!isNativeFs && isFullscreen) {
        setIsFullscreen(false);
      }
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
    };
  }, [isFullscreen]);

  // Lock body scroll in fullscreen mode
  useEffect(() => {
    if (isFullscreen) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [isFullscreen]);

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setNamesText(e.target.value);
    updateNames(e.target.value);
    setWinner(null);
  };

  const drawWheel = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = Math.min(centerX, centerY) - 14;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const numSlices = names.length;
    const sliceAngle = (2 * Math.PI) / numSlices;

    for (let i = 0; i < numSlices; i++) {
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.arc(centerX, centerY, radius, i * sliceAngle, (i + 1) * sliceAngle);
      ctx.fillStyle = COLORS[i % COLORS.length];
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(i * sliceAngle + sliceAngle / 2);
      ctx.textAlign = 'right';
      ctx.fillStyle = '#ffffff';

      // Adaptive font size
      const fontSize = Math.max(13, Math.min(26, Math.floor(400 / numSlices)));
      ctx.font = `bold ${fontSize}px system-ui, -apple-system, sans-serif`;

      const text = names[i];
      const maxTextLength = 14;
      const displayText = text.length > maxTextLength ? text.substring(0, maxTextLength) + '…' : text;

      ctx.fillText(displayText, radius - 24, 6);
      ctx.restore();
    }

    // Center circular badge
    ctx.beginPath();
    ctx.arc(centerX, centerY, 24, 0, 2 * Math.PI);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#cbd5e1';
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(centerX, centerY, 10, 0, 2 * Math.PI);
    ctx.fillStyle = '#4f46e5';
    ctx.fill();
  }, [names]);

  useEffect(() => {
    drawWheel();
  }, [drawWheel]);

  const spin = () => {
    if (isSpinning || names.length <= 1) return;

    setIsSpinning(true);
    setWinner(null);

    const spins = Math.floor(Math.random() * 5) + 6;
    const extraDegree = Math.floor(Math.random() * 360);
    const totalDegree = spins * 360 + extraDegree;

    let currentDegree = rotation;
    const targetDegree = rotation + totalDegree;

    let startTimestamp: number | null = null;
    const duration = 4200;

    let lastTickDegree = currentDegree;

    const animate = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = timestamp - startTimestamp;

      const easeProgress = 1 - Math.pow(1 - Math.min(progress / duration, 1), 4);
      currentDegree = rotation + (targetDegree - rotation) * easeProgress;

      if (canvasRef.current) {
        canvasRef.current.style.transform = `rotate(${currentDegree}deg)`;
      }

      const sliceDegree = 360 / names.length;
      if (currentDegree - lastTickDegree >= sliceDegree) {
        playTick();
        lastTickDegree = currentDegree;
      }

      if (progress < duration) {
        requestAnimationFrame(animate);
      } else {
        setRotation(currentDegree % 360);
        setIsSpinning(false);

        const normalizedRotation = currentDegree % 360;
        const pointerAngle = (270 - normalizedRotation + 360) % 360;
        const winningIndex = Math.floor(pointerAngle / sliceDegree);

        const winningName = names[winningIndex];
        setWinner(winningName);
        playWin();
        confetti({
          particleCount: 160,
          spread: 85,
          origin: { y: 0.6 },
          colors: COLORS,
        });
      }
    };

    requestAnimationFrame(animate);
  };

  const shuffleNames = () => {
    const shuffled = [...names].sort(() => Math.random() - 0.5);
    setNamesText(shuffled.join('\n'));
    updateNames(shuffled.join('\n'));
    setWinner(null);
    setRotation(0);
    if (canvasRef.current) canvasRef.current.style.transform = `rotate(0deg)`;
  };

  const clearNames = () => {
    setNamesText('');
    updateNames('');
    setWinner(null);
    setRotation(0);
    if (canvasRef.current) canvasRef.current.style.transform = `rotate(0deg)`;
  };

  const removeWinner = () => {
    if (!winner) return;
    const filtered = names.filter((n) => n !== winner);
    const newText = filtered.join('\n');
    setNamesText(newText);
    updateNames(newText);
    setWinner(null);
    setRotation(0);
    if (canvasRef.current) canvasRef.current.style.transform = `rotate(0deg)`;
    toast.success(`Removed "${winner}" from the wheel`);
  };

  // Hybrid Fullscreen: Standard Desktop Fullscreen + Mobile Safari / iOS / PWA Immersive Mode
  const toggleFullscreen = async () => {
    if (isFullscreen) {
      setIsFullscreen(false);
      setIsEntriesOpenOnMobile(false);
      try {
        if (document.fullscreenElement || (document as any).webkitFullscreenElement) {
          if (document.exitFullscreen) {
            await document.exitFullscreen();
          } else if ((document as any).webkitExitFullscreen) {
            await (document as any).webkitExitFullscreen();
          }
        }
      } catch {
        // Ignore fallback
      }
    } else {
      setIsFullscreen(true);
      try {
        const el = containerRef.current;
        if (el?.requestFullscreen) {
          await el.requestFullscreen();
        } else if ((el as any)?.webkitRequestFullscreen) {
          await (el as any).webkitRequestFullscreen();
        }
      } catch {
        // Handled via custom CSS fullscreen mode
      }
    }
  };

  return (
    <ToolLayout
      slug="/utility/spin-the-wheel"
      title="Random Name Picker & Spin the Wheel"
      subtitle="Free online random choice generator. Enter names, spin the wheel, and pick a random winner instantly."
      badgeText="Wheel Spinner"
    >
      {!isFullscreen && <RandomSuiteNav currentSlug="/utility/spin-the-wheel" />}
      <div
        ref={containerRef}
        className={`transition-all duration-300 relative select-none ${
          isFullscreen
            ? `fixed inset-0 z-[99999] w-full h-[100dvh] max-h-[100dvh] overflow-hidden flex flex-col justify-between p-3 sm:p-6 overscroll-none pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))] pl-[max(0.75rem,env(safe-area-inset-left))] pr-[max(0.75rem,env(safe-area-inset-right))] transition-colors duration-300 ${
                fsTheme === 'night' ? 'bg-[#1e1d1c] text-white' : 'bg-[#faf9f7] text-[#242322]'
              }`
            : 'w-full'
        }`}
      >
        {/* Fullscreen Top Navigation Bar */}
        {isFullscreen && (
          <div
            className={`relative z-40 flex items-center justify-between w-full pb-2 border-b ${
              fsTheme === 'night' ? 'border-[#353431]/90 bg-[#1e1d1c] text-white' : 'border-[#e6e3dd] bg-[#faf9f7] text-[#242322]'
            }`}
          >
            <div className="flex items-center gap-2">
              <span
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-black border shadow-2xs ${
                  fsTheme === 'night'
                    ? 'bg-[#1e1d1c] border-[#353431] text-[#d6d3ce]'
                    : 'bg-white border-[#e6e3dd] text-[#474542]'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>{names.length} Options</span>
              </span>

              <button
                onClick={() => setSoundEnabled(!soundEnabled)}
                className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                  fsTheme === 'night'
                    ? 'bg-[#1e1d1c] hover:bg-[#141413] text-[#d6d3ce] border-[#353431]'
                    : 'bg-white hover:bg-[#f5f4f1] text-[#474542] border-[#e6e3dd] shadow-2xs'
                }`}
                title={soundEnabled ? 'Mute Audio' : 'Enable Audio'}
              >
                {soundEnabled ? <Volume2 className="w-4 h-4 text-emerald-500" /> : <VolumeX className="w-4 h-4 text-[#5c5955]" />}
              </button>

              {/* Mobile Entries Drawer Button */}
              <button
                onClick={() => setIsEntriesOpenOnMobile(!isEntriesOpenOnMobile)}
                className={`lg:hidden flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                  fsTheme === 'night'
                    ? 'bg-[#1e1d1c] hover:bg-[#141413] text-[#d6d3ce] border-[#353431]'
                    : 'bg-white hover:bg-[#f5f4f1] text-[#474542] border-[#e6e3dd] shadow-2xs'
                }`}
              >
                <Users className="w-3.5 h-3.5 text-[#b8322c]" />
                <span>Edit Names</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              {/* Day / Night Mode Toggle Button (ONLY in Fullscreen) */}
              <button
                onClick={() => {
                  const nextTheme = fsTheme === 'day' ? 'night' : 'day';
                  setFsTheme(nextTheme);
                  toast(nextTheme === 'night' ? 'Night Mode Active' : 'Day Mode Active', { duration: 1500 });
                }}
                className={`p-2 rounded-xl transition-all border cursor-pointer flex items-center gap-1.5 text-xs font-bold ${
                  fsTheme === 'night'
                    ? 'bg-[#1e1d1c] hover:bg-[#141413] text-amber-400 border-[#353431]'
                    : 'bg-white hover:bg-[#f5f4f1] text-[#b8322c] border-[#e6e3dd] shadow-2xs'
                }`}
                title={fsTheme === 'night' ? 'Switch to Day Mode' : 'Switch to Night Mode'}
              >
                {fsTheme === 'night' ? (
                  <>
                    <Sun className="w-4 h-4 text-amber-400" />
                    <span className="hidden sm:inline">Day</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-4 h-4 text-[#b8322c]" />
                    <span className="hidden sm:inline">Night</span>
                  </>
                )}
              </button>

              {/* Exit Fullscreen Button */}
              <button
                onClick={toggleFullscreen}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-black shadow-2xs cursor-pointer transition-all border ${
                  fsTheme === 'night'
                    ? 'bg-[#1e1d1c] hover:bg-[#141413] text-[#d6d3ce] border-[#353431]'
                    : 'bg-white hover:bg-[#f5f4f1] text-[#474542] border-[#e6e3dd]'
                }`}
                title="Exit Fullscreen (Esc)"
              >
                <Minimize className="w-4 h-4 text-[#5c5955]" />
                <span className="hidden xs:inline">Exit Fullscreen</span>
              </button>
            </div>
          </div>
        )}

        {/* Main Content Workspace: Side-by-side on desktop, stacked or drawer on mobile */}
        <div
          className={`flex flex-col lg:flex-row gap-4 sm:gap-6 items-stretch flex-1 ${
            isFullscreen ? 'overflow-hidden my-auto' : ''
          }`}
        >
          {/* Controls Panel (Always visible in normal mode; on mobile in fullscreen it acts as a slide-over modal) */}
          <div
            className={`w-full lg:w-1/3 flex flex-col transition-all ${
              isFullscreen
                ? isEntriesOpenOnMobile
                  ? `fixed inset-x-2 bottom-2 top-16 z-50 p-4 rounded-[14px] border flex flex-col shadow-2xl backdrop-blur-xl ${
                      fsTheme === 'night'
                        ? 'bg-[#1e1d1c]/98 border-[#353431] text-white'
                        : 'bg-white/98 border-[#e6e3dd] text-[#242322]'
                    }`
                  : 'hidden lg:flex lg:h-full lg:justify-center'
                : 'order-2 lg:order-1'
            }`}
          >
            <div
              className={`p-5 rounded-[14px] border shadow-sm flex-1 flex flex-col ${
                isFullscreen && fsTheme === 'night'
                  ? 'bg-[#1e1d1c] border-[#353431] text-white'
                  : 'bg-white border-[#e6e3dd] text-[#242322]'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-black text-sm sm:text-base flex items-center gap-2">
                  <span>Wheel Entries ({names.length})</span>
                </h3>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={shuffleNames}
                    title="Shuffle Names"
                    className={`p-2 rounded-lg transition-colors cursor-pointer ${
                      isFullscreen && fsTheme === 'night'
                        ? 'hover:bg-[#141413] text-[#5c5955] hover:text-white'
                        : 'hover:bg-[#f5f4f1] text-[#5c5955] hover:text-[#b8322c]'
                    }`}
                  >
                    <Shuffle className="w-4 h-4" />
                  </button>
                  <button
                    onClick={clearNames}
                    title="Clear All"
                    className={`p-2 rounded-lg transition-colors cursor-pointer ${
                      isFullscreen && fsTheme === 'night'
                        ? 'hover:bg-[#141413] text-[#5c5955] hover:text-rose-400'
                        : 'hover:bg-rose-50 text-[#5c5955] hover:text-rose-600'
                    }`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                  {isFullscreen && isEntriesOpenOnMobile && (
                    <button
                      onClick={() => setIsEntriesOpenOnMobile(false)}
                      className={`p-2 rounded-lg ml-1 cursor-pointer ${
                        fsTheme === 'night' ? 'text-[#5c5955] hover:text-white hover:bg-[#141413]' : 'text-[#5c5955] hover:text-[#242322] hover:bg-[#f5f4f1]'
                      }`}
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              <textarea
                value={namesText}
                onChange={handleTextChange}
                placeholder="Enter names here...&#10;One name per line"
                className={`w-full flex-1 min-h-[140px] lg:min-h-[260px] p-4 rounded-[12px] border resize-none font-medium text-xs sm:text-sm shadow-inner transition-all leading-relaxed outline-none focus:ring-2 ${
                  isFullscreen && fsTheme === 'night'
                    ? 'bg-[#292826]/90 border-[#353431] text-white focus:ring-[#242322]/15 placeholder:text-[#5c5955]'
                    : 'bg-[#faf9f7] border-[#e6e3dd] focus:border-[#242322] focus:ring-[#242322]/15 text-[#242322] placeholder:text-[#5c5955]'
                }`}
              />

              {/* Normal mode footer controls */}
              {!isFullscreen && (
                <div className="mt-4 flex items-center justify-between pt-2 border-t border-[#e6e3dd]">
                  <button
                    onClick={() => setSoundEnabled(!soundEnabled)}
                    className="flex items-center gap-2 text-xs font-bold text-[#474542] hover:text-[#b8322c] transition-colors px-2 py-1.5 rounded-xl hover:bg-[#faf9f7] cursor-pointer"
                  >
                    {soundEnabled ? <Volume2 className="w-4 h-4 text-emerald-600" /> : <VolumeX className="w-4 h-4 text-[#5c5955]" />}
                    <span>{soundEnabled ? 'Sound On' : 'Sound Off'}</span>
                  </button>

                  <button
                    onClick={toggleFullscreen}
                    className="flex items-center gap-1.5 text-xs font-black text-[#b8322c] hover:text-[#242322] bg-[#f5f4f1] hover:bg-[#f5f4f1] px-3 py-1.5 rounded-xl transition-all cursor-pointer"
                  >
                    <Maximize className="w-3.5 h-3.5" />
                    <span>Fullscreen View</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Wheel Stage Area */}
          <div
            className={`flex flex-col items-center justify-center relative overflow-hidden transition-all flex-1 ${
              isFullscreen
                ? fsTheme === 'night'
                  ? 'w-full h-full bg-[#1e1d1c]/60 rounded-[14px] border border-[#353431]/80 p-3 sm:p-6 shadow-inner'
                  : 'w-full h-full bg-[#faf9f7] rounded-[14px] border border-[#e6e3dd] p-3 sm:p-6 shadow-inner'
                : 'order-1 lg:order-2 w-full lg:w-2/3 p-6 sm:p-10 bg-[#faf9f7] rounded-[14px] border border-[#e6e3dd] min-h-[380px]'
            }`}
          >
            {/* Winner Floating Banner with Option to Remove */}
            {winner && !isSpinning && (
              <div className="absolute top-3 sm:top-6 z-30 animate-in slide-in-from-top-6 fade-in duration-300 px-2 max-w-full">
                <div className="bg-white text-[#242322] px-5 sm:px-8 py-3 rounded-[12px] sm:rounded-full shadow-lg border-2 border-[#c93b35] flex flex-wrap items-center justify-center gap-3">
                  <Trophy className="w-6 h-6 text-[#b8322c] shrink-0 animate-bounce" />
                  <span className="text-xl sm:text-2xl font-medium text-[#242322] truncate max-w-[200px] sm:max-w-xs text-center">
                    {winner}
                  </span>
                  <button
                    onClick={removeWinner}
                    className="flex items-center gap-1 text-[11px] font-black bg-[#f5f4f1] hover:bg-rose-50 text-[#474542] hover:text-rose-600 px-2.5 py-1 rounded-full transition-colors shrink-0 cursor-pointer"
                    title="Remove winner from wheel"
                  >
                    <UserCheck className="w-3 h-3" />
                    <span>Remove</span>
                  </button>
                </div>
              </div>
            )}

            {/* Wheel Canvas Container */}
            <div className="relative my-auto flex flex-col items-center justify-center">
              {/* Pointer Marker */}
              <div className="absolute -top-5 sm:-top-7 left-1/2 -translate-x-1/2 z-20 drop-shadow-xl pointer-events-none">
                <div
                  className={`w-0 h-0 border-l-[14px] sm:border-l-[18px] border-l-transparent border-r-[14px] sm:border-r-[18px] border-r-transparent border-t-[28px] sm:border-t-[38px] ${
                    isFullscreen && fsTheme === 'night' ? 'border-t-white' : 'border-t-slate-900'
                  }`}
                />
              </div>

              {/* Wheel Disc */}
              <div className="relative rounded-full shadow-2xl ring-4 sm:ring-8 ring-white bg-white p-1.5 sm:p-2.5 max-w-full">
                <div className="rounded-full shadow-inner bg-[#faf9f7] p-1 flex items-center justify-center">
                  <canvas
                    ref={canvasRef}
                    width={600}
                    height={600}
                    className="rounded-full drop-shadow-sm transition-transform max-w-[min(82vw,44dvh,460px)] max-h-[min(82vw,44dvh,460px)] w-auto h-auto"
                    style={{ transformOrigin: 'center center' }}
                  />
                </div>
              </div>
            </div>

            {/* Big Spin Action Button */}
            <button
              onClick={spin}
              disabled={isSpinning || names.length <= 1}
              className="mt-4 sm:mt-6 z-20 group relative px-8 py-3.5 sm:px-14 sm:py-5 rounded-full bg-[#c93b35] text-white font-black text-base sm:text-xl shadow-[0_0_35px_-8px_rgba(99,102,241,0.6)] hover:shadow-[0_0_50px_-8px_rgba(99,102,241,0.8)] hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:hover:scale-100 disabled:cursor-not-allowed overflow-hidden w-full max-w-[280px] sm:max-w-none sm:w-auto cursor-pointer"
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 rounded-full" />
              <span className="relative flex items-center justify-center gap-2 whitespace-nowrap">
                <RotateCcw className={`w-5 h-5 sm:w-6 sm:h-6 shrink-0 ${isSpinning ? 'animate-spin' : ''}`} />
                <span>{isSpinning ? 'SPINNING...' : 'SPIN THE WHEEL'}</span>
              </span>
            </button>
          </div>
        </div>

        {/* Fullscreen Quick-Dismiss Footer Bar */}
        {isFullscreen && (
          <div
            className={`relative z-20 flex items-center justify-between text-[11px] font-bold pt-2 border-t mt-2 ${
              fsTheme === 'night' ? 'border-slate-900 text-[#5c5955] bg-[#1e1d1c]' : 'border-[#e6e3dd] text-[#5c5955] bg-[#faf9f7]'
            }`}
          >
            <span>FileZenith Random Wheel</span>
            <button
              onClick={toggleFullscreen}
              className={`underline cursor-pointer ${fsTheme === 'night' ? 'text-[#5c5955] hover:text-white' : 'text-[#5c5955] hover:text-[#242322]'}`}
            >
              Exit Fullscreen (Esc)
            </button>
          </div>
        )}
      </div>
    </ToolLayout>
  );
}
