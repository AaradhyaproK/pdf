'use client';

import Link from 'next/link';
import { Dices, Coins, Hash, Disc, Sparkles } from 'lucide-react';

interface RandomSuiteNavProps {
  currentSlug: string;
}

const SUITE_TOOLS = [
  {
    name: 'Spin the Wheel',
    slug: '/utility/spin-the-wheel',
    icon: Disc,
    badge: 'Wheel',
    activeBorder: 'border-[#242322] text-white bg-[#242322]',
  },
  {
    name: 'Coin Flip',
    slug: '/utility/coin-flip',
    icon: Coins,
    badge: '3D Toss',
    activeBorder: 'border-[#242322] text-white bg-[#242322]',
  },
  {
    name: 'Roll the Dice',
    slug: '/utility/dice-roller',
    icon: Dices,
    badge: '1-12 Dice',
    activeBorder: 'border-[#242322] text-white bg-[#242322]',
  },
  {
    name: 'Random Number',
    slug: '/utility/random-number-picker',
    icon: Hash,
    badge: 'Picker',
    activeBorder: 'border-[#242322] text-white bg-[#242322]',
  },
];

export function RandomSuiteNav({ currentSlug }: RandomSuiteNavProps) {
  return (
    <div className="w-full mb-4 sm:mb-6">
      <div className="flex items-center justify-between gap-2 px-1 mb-2">
        <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#5c5955]">
          <Sparkles className="w-3.5 h-3.5 text-[#b8322c]" />
          <span>Random Chance & Decision Suite</span>
        </div>
        <span className="text-[10px] font-mono text-[#5c5955] hidden sm:inline">
          100% Free • Client-Side • Truly Random
        </span>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none snap-x snap-mandatory">
        {SUITE_TOOLS.map((tool) => {
          const isActive = currentSlug === tool.slug || (tool.slug === '/utility/dice-roller' && currentSlug === '/utility/roll-the-dice');
          const Icon = tool.icon;

          return (
            <Link
              key={tool.slug}
              href={tool.slug}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-[10px] border transition-all duration-150 shrink-0 snap-start text-xs font-medium ${
                isActive
                  ? tool.activeBorder
                  : 'bg-white hover:bg-[#f5f4f1] border-[#e6e3dd] text-[#474542] hover:text-[#242322]'
              }`}
            >
              <div
                className={`p-1.5 rounded-[6px] ${
                  isActive ? 'bg-[#353431] text-white' : 'bg-[#f5f4f1] text-[#474542]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
              </div>
              <span className="whitespace-nowrap">{tool.name}</span>
              <span
                className={`text-[9px] px-1.5 py-0.5 rounded-[4px] font-mono uppercase tracking-wider ${
                  isActive
                    ? 'bg-[#c93b35] text-white'
                    : 'bg-[#f5f4f1] text-[#5c5955] border border-[#e6e3dd]'
                }`}
              >
                {tool.badge}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
