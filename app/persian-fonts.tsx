'use client';

import { Type } from 'lucide-react';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const persianFontFaces = `
  @font-face { font-family: 'Dabestan Vazirmatn'; src: url('${basePath}/fonts/Vazirmatn.ttf') format('truetype'); font-weight: 100 900; font-display: swap; }
  @font-face { font-family: 'Dabestan Naskh'; src: url('${basePath}/fonts/NotoNaskhArabic.ttf') format('truetype'); font-weight: 100 900; font-display: swap; }
  @font-face { font-family: 'Dabestan Kufi'; src: url('${basePath}/fonts/NotoKufiArabic.ttf') format('truetype'); font-weight: 100 900; font-display: swap; }
  @font-face { font-family: 'Dabestan Nastaliq'; src: url('${basePath}/fonts/NotoNastaliqUrdu.ttf') format('truetype'); font-weight: 400 700; font-display: swap; }
`;

export const persianFonts = [
  { id: 'modern', label: 'Modern', family: "'Dabestan Vazirmatn', Tahoma, sans-serif" },
  { id: 'naskh', label: 'Naskh', family: "'Dabestan Naskh', 'Noto Naskh Arabic', serif" },
  { id: 'kufi', label: 'Kufi', family: "'Dabestan Kufi', sans-serif" },
  { id: 'nastaliq', label: 'Nastaliq', family: "'Dabestan Nastaliq', serif" },
] as const;

export type PersianFontId = typeof persianFonts[number]['id'] | 'compare';

export const activePersianFont = (id: PersianFontId) => persianFonts.find((font) => font.id === id) || persianFonts[0];

export function PersianFontPicker({ value, onChange, compact = false, ariaLabel = 'Persian font' }: {
  value: PersianFontId;
  onChange: (font: PersianFontId) => void;
  compact?: boolean;
  ariaLabel?: string;
}) {
  return (
    <div className={`rounded-3xl border border-[#ddd8cb] bg-[#f8f5ed] ${compact ? 'p-3' : 'p-4 sm:p-5'}`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.13em] text-[#65736b]"><Type className="size-4 text-[#a6631d]" /> Persian font practice</p>
        {!compact && <p className="text-[11px] text-[#7c857f]">The letters stay the same even when their proportions change.</p>}
      </div>
      <div className={`mt-3 grid gap-2 ${compact ? 'grid-cols-2' : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5'}`} role="radiogroup" aria-label={ariaLabel}>
        {persianFonts.map((font) => (
          <button key={font.id} onClick={() => onChange(font.id)} role="radio" aria-checked={value === font.id} className={`rounded-2xl border text-center transition ${compact ? 'px-2 py-2' : 'px-3 py-2.5'} ${value === font.id ? 'border-[#173e33] bg-[#173e33] text-white shadow-sm' : 'border-[#ddd8cb] bg-white text-[#41554b] hover:border-[#c99150]'}`}>
            <span className={`block ${compact ? 'text-xl leading-7' : 'text-2xl leading-9'}`} dir="rtl" style={{ fontFamily: font.family }}>ب پ</span>
            <span className="block text-[9px] font-bold uppercase tracking-[.1em]">{font.label}</span>
          </button>
        ))}
        <button onClick={() => onChange('compare')} role="radio" aria-checked={value === 'compare'} className={`rounded-2xl border text-center transition ${compact ? 'px-2 py-2' : 'px-3 py-2.5'} ${value === 'compare' ? 'border-[#173e33] bg-[#173e33] text-white shadow-sm' : 'border-[#ddd8cb] bg-white text-[#41554b] hover:border-[#c99150]'}`}>
          <span className={`grid place-items-center font-bold ${compact ? 'h-7 text-base' : 'h-9 text-lg'}`}>4×</span>
          <span className="block text-[9px] font-bold uppercase tracking-[.1em]">Compare all</span>
        </button>
      </div>
    </div>
  );
}
