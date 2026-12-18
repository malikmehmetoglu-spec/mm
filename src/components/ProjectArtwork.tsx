import React from 'react';
import type { ProjectArtworkStyle } from '../data/portfolioData';

interface ProjectArtworkProps {
  styleType: ProjectArtworkStyle;
  accentColor: string;
  surfaceTint: string;
  imageUrl?: string;
  alt: string;
  variant?: 'primary' | 'detail' | 'system';
  className?: string;
}

/**
 * Renders either a real user-supplied project image (if `imageUrl` is provided
 * in src/data/portfolioData.ts) or a bespoke editorial vector/UI artwork mockup
 * harmonized with the warm sunlit portfolio palette.
 */
export function ProjectArtwork({
  styleType,
  accentColor,
  surfaceTint,
  imageUrl,
  alt,
  variant = 'primary',
  className = '',
}: ProjectArtworkProps) {
  if (imageUrl) {
    return (
      <div
        className={`relative overflow-hidden ${className}`}
        style={{ backgroundColor: surfaceTint }}
      >
        <img
          src={imageUrl}
          alt={alt}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden select-none ${className}`}
      style={{ backgroundColor: surfaceTint }}
      aria-label={alt}
    >
      {/* Subtle sunlit corner glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full opacity-25 blur-2xl"
        style={{ backgroundColor: accentColor }}
      />

      {styleType === 'editorial-identity' && (
        <div className="relative h-full w-full p-6 sm:p-8 flex items-center justify-center">
          <div className="grid grid-cols-12 gap-3.5 w-full max-w-[460px] items-stretch">
            {/* Editorial Book Cover */}
            <div className="col-span-7 rounded-lg bg-[#FFFDF9] p-5 shadow-[0_14px_30px_-14px_rgba(26,36,51,0.18)] border border-[#1A2433]/8 flex flex-col justify-between min-h-[190px]">
              <div className="flex items-center justify-between text-[10px] font-mono-tabular text-[#5A6577]">
                <span>ANATOLIA</span>
                <span>2025</span>
              </div>
              <div className="my-4">
                <svg viewBox="0 0 80 46" className="w-16 h-10 text-[#C46243]" fill="none">
                  <path d="M8 42V22C8 12.6 15.6 5 25 5C34.4 5 42 12.6 42 22V42" stroke="currentColor" strokeWidth="2.5" />
                  <path d="M36 42V24C36 16.3 42.3 10 50 10C57.7 10 64 16.3 64 24V42" stroke="#1A2433" strokeWidth="2.2" />
                  <line x1="4" y1="42" x2="72" y2="42" stroke="#1A2433" strokeWidth="1.6" />
                </svg>
              </div>
              <div>
                <div className="font-display text-lg font-semibold leading-tight text-[#1A2433]">
                  {variant === 'detail' ? 'Mirrored Spreads' : variant === 'system' ? 'Wayfinding Atlas' : 'Annual Monograph'}
                </div>
                <div className="mt-1 text-[10px] text-[#5A6577]">
                  Istanbul · Dual-Script Edition
                </div>
              </div>
            </div>

            {/* Color Swatches & Bilingual Specimen Card */}
            <div className="col-span-5 flex flex-col gap-3">
              <div className="flex-1 rounded-lg bg-[#C46243] p-4 text-[#FFFDF9] shadow-[0_12px_24px_-12px_rgba(196,98,67,0.45)] flex flex-col justify-between">
                <span className="text-[10px] opacity-80 font-mono-tabular">PANTONE TERRA</span>
                <div className="font-display text-2xl font-semibold">Aa أ ب</div>
              </div>
              <div className="rounded-lg bg-[#FFFDF9]/90 p-3 border border-[#1A2433]/8 flex items-center gap-1.5">
                <span className="h-5 flex-1 rounded bg-[#1A2433]" />
                <span className="h-5 flex-1 rounded bg-[#C46243]" />
                <span className="h-5 flex-1 rounded bg-[#E5A952]" />
                <span className="h-5 flex-1 rounded bg-[#E8DCCB]" />
              </div>
            </div>
          </div>
        </div>
      )}

      {styleType === 'commerce-web' && (
        <div className="relative h-full w-full p-6 sm:p-8 flex items-center justify-center">
          <div className="w-full max-w-[480px] rounded-xl bg-[#FFFDF9] border border-[#1A2433]/10 shadow-[0_18px_36px_-16px_rgba(26,36,51,0.18)] overflow-hidden">
            {/* Browser Bar */}
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#1A2433]/8 bg-[#FAF7F2]">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#C46243]/60" />
                <span className="h-2 w-2 rounded-full bg-[#E5A952]/70" />
                <span className="h-2 w-2 rounded-full bg-[#2B7A9E]/60" />
              </div>
              <span className="font-mono-tabular text-[10px] text-[#5A6577]">
                vela-collective.shop
              </span>
              <span className="text-[10px] font-medium text-[#2B7A9E]">EN / AR</span>
            </div>
            {/* Storefront Body */}
            <div className="p-5 grid grid-cols-12 gap-4 items-center">
              <div className="col-span-6 space-y-2.5">
                <span className="text-[10px] font-medium text-[#2B7A9E]">
                  {variant === 'detail' ? 'AEGEAN STONEWARE' : 'AUTUMN ATELIER'}
                </span>
                <div className="font-display text-xl font-semibold leading-tight text-[#1A2433]">
                  Hand-thrown coastal ceramics
                </div>
                <div className="space-y-1.5">
                  <div className="h-1.5 w-full rounded-full bg-[#1A2433]/12" />
                  <div className="h-1.5 w-4/5 rounded-full bg-[#1A2433]/10" />
                </div>
                <div className="pt-1 inline-flex items-center rounded-full bg-[#2B7A9E] px-3 py-1 text-[10px] font-semibold text-white">
                  Explore Collection
                </div>
              </div>
              <div className="col-span-6 rounded-lg bg-gradient-to-br from-[#D8E7EE] via-[#E9DFCE] to-[#DEC2A4] p-4 flex items-end justify-center min-h-[132px]">
                <svg viewBox="0 0 90 80" className="w-20 h-18" fill="none">
                  <ellipse cx="45" cy="70" rx="26" ry="5" fill="#1A2433" fillOpacity="0.12" />
                  <path
                    d="M32 22C32 18 58 18 58 22L63 54C64 62 56 68 45 68C34 68 26 62 27 54L32 22Z"
                    fill="#FFFDF9"
                    stroke="#1A2433"
                    strokeWidth="1.5"
                  />
                  <path d="M29 44C36 47 54 47 61 44" stroke="#2B7A9E" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M30 51C37 54 53 54 60 51" stroke="#C46243" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      )}

      {styleType === 'operations-dashboard' && (
        <div className="relative h-full w-full p-6 flex items-center justify-center">
          <div className="w-full max-w-[420px] rounded-xl bg-[#FFFDF9] border border-[#1A2433]/10 shadow-[0_16px_32px_-16px_rgba(26,36,51,0.16)] p-4 space-y-3.5">
            <div className="flex items-center justify-between border-b border-[#1A2433]/8 pb-2.5">
              <div>
                <div className="text-[11px] font-semibold text-[#1A2433]">Noor Field Ledger</div>
                <div className="text-[10px] text-[#5A6577]">Q4 Program Disbursement</div>
              </div>
              <span className="font-mono-tabular text-[11px] font-semibold text-[#2B7A9E]">
                94.2% Allocated
              </span>
            </div>
            {/* Bar chart visualization */}
            <div className="grid grid-cols-6 gap-2 items-end h-24 pt-2 px-1">
              {[48, 72, 61, 88, 79, 95].map((pct, i) => (
                <div key={i} className="flex flex-col items-center gap-1 h-full justify-end">
                  <div
                    className="w-full rounded-t-md"
                    style={{
                      height: `${pct}%`,
                      backgroundColor: i === 5 ? '#C46243' : i % 2 === 0 ? '#2B7A9E' : '#8DB8CB',
                    }}
                  />
                </div>
              ))}
            </div>
            {/* Tabular rows */}
            <div className="space-y-1.5 pt-1 border-t border-[#1A2433]/8">
              <div className="flex justify-between text-[10px] text-[#5A6577] font-mono-tabular">
                <span>Water & Shelter Grant</span>
                <span className="text-[#1A2433] font-medium">$142,800</span>
              </div>
              <div className="flex justify-between text-[10px] text-[#5A6577] font-mono-tabular">
                <span>Mobile Clinic Supplies</span>
                <span className="text-[#1A2433] font-medium">$86,450</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {styleType === 'botanical-packaging' && (
        <div className="relative h-full w-full p-6 flex items-center justify-center">
          <div className="flex items-end gap-4">
            {/* Olive Oil Bottle Label Card */}
            <div className="w-36 rounded-t-2xl rounded-b-lg bg-[#FFFDF9] border border-[#1A2433]/12 p-4 shadow-[0_16px_32px_-14px_rgba(26,36,51,0.18)] text-center">
              <div className="text-[9px] tracking-[0.2em] text-[#5A6577]">EST. 1968</div>
              <svg viewBox="0 0 64 52" className="mx-auto my-2.5 h-11 w-14 text-[#5B7447]" fill="none">
                <path d="M12 42C24 34 38 22 50 10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                <ellipse cx="28" cy="24" rx="8" ry="3.6" transform="rotate(-35 28 24)" fill="currentColor" fillOpacity="0.25" stroke="currentColor" strokeWidth="1.2" />
                <ellipse cx="38" cy="30" rx="8" ry="3.6" transform="rotate(20 38 30)" fill="currentColor" fillOpacity="0.25" stroke="currentColor" strokeWidth="1.2" />
                <circle cx="24" cy="34" r="4" fill="#E5A952" stroke="#1A2433" strokeWidth="1" />
                <circle cx="42" cy="18" r="3.5" fill="#C46243" stroke="#1A2433" strokeWidth="1" />
              </svg>
              <div className="font-display text-base font-semibold text-[#1A2433]">Mersin Grove</div>
              <div className="mt-0.5 text-[9px] text-[#C46243] font-mono-tabular">EARLY HARVEST · 04</div>
            </div>

            {/* Harvest Stamp Box */}
            <div className="w-24 rounded-lg bg-[#E5A952]/25 border border-[#C46243]/25 p-3 text-center">
              <div className="mx-auto h-10 w-10 rounded-full border border-dashed border-[#C46243] flex items-center justify-center font-mono-tabular text-[10px] font-semibold text-[#C46243]">
                0.18%
              </div>
              <div className="mt-2 text-[9px] font-medium text-[#1A2433]">Cold Pressed</div>
            </div>
          </div>
        </div>
      )}

      {styleType === 'mobile-field-app' && (
        <div className="relative h-full w-full p-6 flex items-center justify-center gap-4">
          {/* Phone Device Frame */}
          <div className="w-[162px] rounded-[24px] bg-[#1A2433] p-2 shadow-[0_20px_36px_-14px_rgba(26,36,51,0.32)]">
            <div className="rounded-[18px] bg-[#FAF7F2] p-3 space-y-2.5">
              <div className="flex items-center justify-between text-[9px] font-mono-tabular text-[#5A6577]">
                <span>SITE B-14</span>
                <span className="text-[#2B7A9E] font-semibold">SYNCED</span>
              </div>
              <div className="rounded-lg bg-white p-2.5 border border-[#1A2433]/8">
                <div className="text-[10px] font-semibold text-[#1A2433]">North Facade Grid</div>
                <div className="mt-1.5 h-10 rounded bg-[#EBF2F6] relative overflow-hidden">
                  <div className="absolute inset-0 opacity-30 bg-[linear-gradient(to_right,#2B7A9E_1px,transparent_1px),linear-gradient(to_bottom,#2B7A9E_1px,transparent_1px)] bg-[size:10px_10px]" />
                  <span className="absolute left-5 top-3 h-3 w-3 rounded-full bg-[#C46243] ring-2 ring-white" />
                  <span className="absolute right-6 bottom-2.5 h-3 w-3 rounded-full bg-[#2B7A9E] ring-2 ring-white" />
                </div>
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center justify-between rounded-md bg-white px-2 py-1.5 border border-[#1A2433]/8 text-[9px]">
                  <span className="text-[#1A2433] font-medium">Slab Elevation</span>
                  <span className="text-[#3D7A5A] font-semibold">OK</span>
                </div>
                <div className="flex items-center justify-between rounded-md bg-white px-2 py-1.5 border border-[#1A2433]/8 text-[9px]">
                  <span className="text-[#1A2433] font-medium">Glazing Joint</span>
                  <span className="text-[#C46243] font-semibold">NOTE</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {styleType === 'exhibition-poster' && (
        <div className="relative h-full w-full p-6 flex items-center justify-center gap-3">
          {/* Triptych Poster Series */}
          {[
            { bg: '#2B7A9E', ink: '#FFFDF9', accent: '#E5A952', num: 'I' },
            { bg: '#FFFDF9', ink: '#1A2433', accent: '#C46243', num: 'II' },
            { bg: '#C46243', ink: '#FFFDF9', accent: '#F2DFC1', num: 'III' },
          ].map((poster) => (
            <div
              key={poster.num}
              className="w-24 sm:w-28 h-40 rounded-md p-3 shadow-[0_14px_28px_-14px_rgba(26,36,51,0.24)] border border-[#1A2433]/8 flex flex-col justify-between"
              style={{ backgroundColor: poster.bg, color: poster.ink }}
            >
              <div className="flex justify-between text-[9px] font-mono-tabular opacity-80">
                <span>BOSPHORUS</span>
                <span>{poster.num}</span>
              </div>
              <div className="space-y-1.5">
                <div className="h-8 w-full rounded-sm" style={{ backgroundColor: poster.accent, opacity: 0.9 }} />
                <div className="h-1.5 w-3/4 rounded-full bg-current opacity-45" />
              </div>
              <div className="font-display text-xs font-semibold leading-tight">
                Coastal Form 23
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
