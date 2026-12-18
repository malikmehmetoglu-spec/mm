import React from 'react';
import { PARTNERS, UI_COPY, type PartnerItem } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';

function PartnerEmblem({
  emblem,
  color,
}: {
  emblem: PartnerItem['emblem'];
  color: string;
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      className="h-7 w-7 shrink-0 transition-colors duration-300"
      style={{ color }}
      fill="none"
      aria-hidden="true"
    >
      {emblem === 'arch' && (
        <>
          <path d="M7 26V15C7 10 11 6 16 6C21 6 25 10 25 15V26" stroke="currentColor" strokeWidth="2.2" />
          <path d="M12 26V17C12 14.8 13.8 13 16 13C18.2 13 20 14.8 20 17V26" stroke="currentColor" strokeWidth="1.6" opacity="0.65" />
          <line x1="4" y1="26" x2="28" y2="26" stroke="currentColor" strokeWidth="1.8" />
        </>
      )}
      {emblem === 'waves' && (
        <>
          <path d="M4 13C7.5 9.5 11.5 9.5 15 13C18.5 16.5 22.5 16.5 28 11.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M4 20C7.5 16.5 11.5 16.5 15 20C18.5 23.5 22.5 23.5 28 18.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" opacity="0.65" />
        </>
      )}
      {emblem === 'sun' && (
        <>
          <circle cx="16" cy="16" r="5.5" stroke="currentColor" strokeWidth="2.1" />
          <path d="M16 5V8M16 24V27M5 16H8M24 16H27M8.2 8.2L10.3 10.3M21.7 21.7L23.8 23.8M23.8 8.2L21.7 10.3M10.3 21.7L8.2 23.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </>
      )}
      {emblem === 'grid' && (
        <>
          <rect x="6" y="6" width="8.5" height="8.5" rx="1.5" stroke="currentColor" strokeWidth="2" />
          <rect x="17.5" y="6" width="8.5" height="8.5" rx="1.5" stroke="currentColor" strokeWidth="2" opacity="0.6" />
          <rect x="6" y="17.5" width="8.5" height="8.5" rx="1.5" stroke="currentColor" strokeWidth="2" opacity="0.6" />
          <rect x="17.5" y="17.5" width="8.5" height="8.5" rx="1.5" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="2" />
        </>
      )}
      {emblem === 'leaf' && (
        <>
          <path d="M8 24C8 14 14 7 25 6C24 17 18 24 8 24Z" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.14" />
          <path d="M8 24L20 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </>
      )}
      {emblem === 'prism' && (
        <>
          <path d="M16 5L27 25H5L16 5Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M16 5L16 25" stroke="currentColor" strokeWidth="1.5" opacity="0.55" />
        </>
      )}
      {emblem === 'bridge' && (
        <>
          <path d="M4 22H28" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M6 22C8.5 14 12 10 16 10C20 10 23.5 14 26 22" stroke="currentColor" strokeWidth="2.1" />
          <line x1="16" y1="10" x2="16" y2="22" stroke="currentColor" strokeWidth="1.5" opacity="0.65" />
        </>
      )}
      {emblem === 'compass' && (
        <>
          <circle cx="16" cy="16" r="10" stroke="currentColor" strokeWidth="1.9" />
          <path d="M19.8 12.2L17.4 17.4L12.2 19.8L14.6 14.6L19.8 12.2Z" fill="currentColor" fillOpacity="0.25" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </>
      )}
    </svg>
  );
}

export function ClientsMarquee() {
  const { t, isRtl } = useLanguage();

  const renderGroup = (prefix: string) =>
    PARTNERS.map((partner) => (
      <div
        key={`${prefix}-${partner.id}`}
        dir={isRtl ? 'rtl' : 'ltr'}
        className="group mx-4 sm:mx-6 flex items-center gap-3.5 rounded-2xl px-5 py-3.5 transition-all duration-300 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 hover:bg-white/75"
      >
        {partner.logoUrl ? (
          <img
            src={partner.logoUrl}
            alt={partner.name}
            referrerPolicy="no-referrer"
            className="h-7 w-auto object-contain"
          />
        ) : (
          <PartnerEmblem emblem={partner.emblem} color={partner.brandColor} />
        )}
        <div className="leading-tight whitespace-nowrap">
          <div className="font-display text-lg font-semibold text-[#1A2433]">
            {partner.name}
          </div>
          <div className="text-[11px] text-[#5A6577]">{t(partner.sector)}</div>
        </div>
      </div>
    ));

  return (
    <section
      id="clients"
      className="relative sage-section py-20 md:py-24 border-y border-[#1A2433]/[0.06] overflow-hidden"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-12 mb-10">
        <p className="text-xs font-semibold tracking-[0.14em] text-[#2B7A9E] mb-2.5">
          {t(UI_COPY.clients.eyebrow)}
        </p>
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1A2433]">
          {t(UI_COPY.clients.heading)}
        </h2>
      </div>

      {/* Seamless Infinite Marquee (pauses on hover, reveals true partner colors) */}
      <div dir="ltr" className="marquee-wrapper relative w-full overflow-hidden py-2">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-28 bg-gradient-to-r from-[#F2F5F0] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-28 bg-gradient-to-l from-[#F2F5F0] to-transparent"
        />

        <div className="marquee-inner items-center">
          <div className="flex items-center">{renderGroup('a')}</div>
          <div className="flex items-center" aria-hidden="true">
            {renderGroup('b')}
          </div>
        </div>
      </div>
    </section>
  );
}
