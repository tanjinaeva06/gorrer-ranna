import React, { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';
import { Dish } from '../data/ghorerData';

interface DishVisualProps {
  dish: Dish;
  className?: string;
}

export const DishVisual: React.FC<DishVisualProps> = ({ dish, className = '' }) => {
  const [imgError, setImgError] = useState(false);

  if (dish.image && !imgError) {
    return (
      <img
        src={dish.image}
        alt={`${dish.title} — ${dish.bengaliTitle}`}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${className}`}
      />
    );
  }

  // Bespoke editorial culinary SVG & typographic card for secondary dishes beyond the 6 image slots
  const paletteMap: Record<NonNullable<Dish['illustrationVariant']>, { bg: string; accent: string; plate: string; garnish: string }> = {
    'chicken-jhol': {
      bg: 'from-[#f7ece7] via-[#fff8f5] to-[#ffdcc3]',
      accent: '#962311',
      plate: '#b83b26',
      garnish: '#005c27',
    },
    'dhedosh-dal': {
      bg: 'from-[#eef8f0] via-[#fff8f5] to-[#e4f2e7]',
      accent: '#005c27',
      plate: '#904d00',
      garnish: '#007735',
    },
    'gorur-bhuna': {
      bg: 'from-[#f6e6df] via-[#fcf1ec] to-[#ffdcc3]',
      accent: '#6e3900',
      plate: '#962311',
      garnish: '#904d00',
    },
    khichuri: {
      bg: 'from-[#fff2df] via-[#fff8f5] to-[#ffdcc3]',
      accent: '#904d00',
      plate: '#fe932c',
      garnish: '#005c27',
    },
    shobji: {
      bg: 'from-[#ecf7ee] via-[#fff8f5] to-[#f7ece7]',
      accent: '#005c27',
      plate: '#007735',
      garnish: '#962311',
    },
    kacchi: {
      bg: 'from-[#fae8e3] via-[#fff8f5] to-[#ffdcc3]',
      accent: '#962311',
      plate: '#904d00',
      garnish: '#005c27',
    },
  };

  const palette = dish.illustrationVariant
    ? paletteMap[dish.illustrationVariant]
    : paletteMap['chicken-jhol'];

  return (
    <div
      className={`w-full h-full bg-gradient-to-br ${palette.bg} relative flex flex-col items-center justify-center p-4 overflow-hidden select-none`}
    >
      <svg
        viewBox="0 0 220 130"
        className="w-40 h-24 drop-shadow-sm transition-transform duration-500 group-hover:scale-105"
        aria-hidden="true"
      >
        {/* Woven mat base */}
        <ellipse cx="110" cy="76" rx="76" ry="34" fill="#ebe0db" />
        {/* Terracotta handi / thali rim */}
        <ellipse cx="110" cy="70" rx="64" ry="28" fill="#ffffff" stroke={palette.accent} strokeWidth="2.5" />
        {/* Curry / Rice center */}
        <ellipse cx="110" cy="68" rx="50" ry="20" fill={palette.plate} opacity="0.16" />
        {/* Steaming rice mound */}
        <path d="M74 66 Q92 40 112 66 Z" fill="#fff8f5" stroke="#e0bfb9" strokeWidth="1.5" />
        {/* Curry bowl */}
        <circle cx="128" cy="66" r="17" fill={palette.plate} opacity="0.9" />
        <circle cx="124" cy="63" r="4" fill="#ffdcc3" opacity="0.7" />
        <circle cx="133" cy="68" r="3" fill="#ffdcc3" opacity="0.6" />
        {/* Green chili & coriander accent */}
        <path d="M118 58 Q128 50 138 56" stroke={palette.garnish} strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <circle cx="102" cy="74" r="2.5" fill={palette.garnish} />
        {/* Steam wisps */}
        <path d="M90 36 Q86 28 92 22" stroke={palette.accent} strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.45" />
        <path d="M126 38 Q131 30 125 24" stroke={palette.accent} strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.45" />
      </svg>
      <div className="mt-1 flex items-center gap-1.5 text-[11px] font-semibold tracking-wide text-on-surface-variant">
        <UtensilsCrossed className="w-3 h-3 text-primary" />
        <span className="truncate max-w-[190px]">{dish.bengaliTitle}</span>
      </div>
    </div>
  );
};
