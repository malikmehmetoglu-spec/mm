import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight } from 'lucide-react';
import {
  HERO_LAYERS,
  JOURNEY_CARDS,
  SITE_INFO,
  UI_COPY,
  type JourneyCardData,
} from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import { smoothScrollTo, subscribeScroll } from '../utils/smoothScroll';

const PRELOAD_SRCS = Object.values(HERO_LAYERS).map((layer) => layer.src);

function JourneyCardIllustration({ id }: { id: JourneyCardData['id'] }) {
  if (id === 'design') {
    return (
      <div className="mt-2.5 flex items-center justify-between gap-2.5">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-1.5">
            <span className="h-4 w-4 rounded-[4px] bg-[#1A2433] shadow-xs" />
            <span className="h-4 w-4 rounded-[4px] bg-[#C46243] shadow-xs" />
            <span className="h-4 w-4 rounded-[4px] bg-[#D49C72] shadow-xs" />
            <span className="h-4 w-4 rounded-[4px] bg-[#F2DFC1] border border-[#1A2433]/10 shadow-xs" />
          </div>
          <div className="h-1 w-14 rounded-full bg-[#1A2433]/18" />
          <div className="h-1 w-9 rounded-full bg-[#1A2433]/12" />
        </div>
        <svg
          viewBox="0 0 36 36"
          className="h-8 w-8 shrink-0 text-[#2B7A9E]"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M6 12C11 7 25 7 30 12"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeDasharray="2 2"
            opacity="0.65"
          />
          <circle cx="6" cy="12" r="2" fill="currentColor" opacity="0.7" />
          <circle cx="30" cy="12" r="2" fill="currentColor" opacity="0.7" />
          <path
            d="M18 11L23 23L18 27L13 23L18 11Z"
            stroke="#C46243"
            strokeWidth="1.5"
            fill="#C46243"
            fillOpacity="0.14"
          />
          <circle cx="18" cy="19.5" r="1.5" fill="#C46243" />
        </svg>
      </div>
    );
  }

  if (id === 'dev') {
    return (
      <div className="mt-2.5 flex items-center justify-between gap-2.5">
        <div className="flex items-center gap-1.5 font-mono-tabular text-sm font-semibold text-[#2B7A9E]">
          <span>&lt;/&gt;</span>
          <div className="flex flex-col gap-1">
            <span className="h-1 w-4 rounded-full bg-[#2B7A9E]/45" />
            <span className="h-1 w-6 rounded-full bg-[#1A2433]/22" />
            <span className="h-1 w-3 rounded-full bg-[#C46243]/50" />
          </div>
        </div>
        <div className="w-16 rounded-md border border-[#2B7A9E]/25 bg-white/75 p-1.5 shadow-2xs">
          <div className="mb-1 flex items-center gap-0.5">
            <span className="h-1 w-1 rounded-full bg-[#C46243]/60" />
            <span className="h-1 w-1 rounded-full bg-[#E5A952]/70" />
            <span className="h-1 w-1 rounded-full bg-[#2B7A9E]/60" />
          </div>
          <div className="grid grid-cols-3 gap-1">
            <div className="col-span-2 h-5 rounded-[3px] bg-[#2B7A9E]/16" />
            <div className="col-span-1 flex flex-col gap-1">
              <div className="h-2 rounded-[2px] bg-[#C46243]/22" />
              <div className="h-2 rounded-[2px] bg-[#1A2433]/14" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (id === 'projects') {
    return (
      <div className="mt-2.5 grid grid-cols-3 gap-1.5">
        <div className="rounded-[5px] border border-[#1A2433]/10 bg-gradient-to-br from-[#F4E6DA] to-[#E6C9B5] p-1.5">
          <div className="h-5 rounded-[3px] bg-[#C46243]/30" />
          <div className="mt-1 h-1 w-4/5 rounded-full bg-[#1A2433]/25" />
        </div>
        <div className="rounded-[5px] border border-[#1A2433]/10 bg-gradient-to-br from-[#E2EFF5] to-[#C8DFEA] p-1.5">
          <div className="h-5 rounded-[3px] bg-[#2B7A9E]/30" />
          <div className="mt-1 h-1 w-3/4 rounded-full bg-[#1A2433]/25" />
        </div>
        <div className="rounded-[5px] border border-[#1A2433]/10 bg-gradient-to-br from-[#F5EEDB] to-[#E9D7B2] p-1.5">
          <div className="h-5 rounded-[3px] bg-[#E5A952]/40" />
          <div className="mt-1 h-1 w-4/5 rounded-full bg-[#1A2433]/25" />
        </div>
      </div>
    );
  }

  return (
    <div className="mt-2.5 flex items-center justify-between gap-2.5">
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#E5A952]" />
          <span className="h-1.5 w-11 rounded-full bg-[#1A2433]/24" />
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-sm bg-[#2B7A9E]/70" />
          <span className="h-1.5 w-8 rounded-full bg-[#1A2433]/18" />
        </div>
      </div>
      <svg
        viewBox="0 0 36 36"
        className="h-8 w-8 shrink-0 text-[#E5A952]"
        fill="none"
        aria-hidden="true"
      >
        <circle
          cx="18"
          cy="14"
          r="8.5"
          fill="#E5A952"
          fillOpacity="0.18"
          stroke="#C46243"
          strokeWidth="1.4"
        />
        <path
          d="M18 9.2L19.4 12.1L22.6 12.5L20.3 14.7L20.9 17.8L18 16.3L15.1 17.8L15.7 14.7L13.4 12.5L16.6 12.1L18 9.2Z"
          fill="#C46243"
        />
        <path
          d="M14 21.5L12.5 30L18 27L23.5 30L22 21.5"
          stroke="#2B7A9E"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const CARD_LAYOUTS = [
  { positionClass: 'right-[19%] lg:right-[26.5%] xl:right-[28%] top-[67%]', baseTilt: -1.4 },
  { positionClass: 'right-[12%] lg:right-[17.5%] xl:right-[19%] top-[52.5%]', baseTilt: 0.9 },
  { positionClass: 'right-[6.5%] lg:right-[10%] xl:right-[11.5%] top-[37.5%]', baseTilt: -0.8 },
  { positionClass: 'right-[2.5%] lg:right-[4%] xl:right-[5%] top-[22%]', baseTilt: 1.1 },
];

export function HeroParallax() {
  const { t, isRtl } = useLanguage();
  const heroRef = useRef<HTMLElement | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [layersLoaded, setLayersLoaded] = useState(false);

  // 7 Authentic Painterly Layer Refs (no synthetic SVG leaves, zero CSS transform transitions)
  const layer1Ref = useRef<HTMLImageElement | null>(null); // Sky & Sun
  const layer2Ref = useRef<HTMLImageElement | null>(null); // Volumetric Clouds
  const layer3Ref = useRef<HTMLImageElement | null>(null); // Soaring Birds & Wisps
  const layer4Ref = useRef<HTMLImageElement | null>(null); // Far Mountains, Sea Bay & Coastal Village
  const layer5Ref = useRef<HTMLImageElement | null>(null); // Midground Rolling Hills & Cypress/Olive Trees
  const layer6Ref = useRef<HTMLImageElement | null>(null); // Main Grassy Hillside & Winding Stone Trail
  const layer7Ref = useRef<HTMLImageElement | null>(null); // Character Cutout: Malik Mehmetoğlu

  const heroTitleRef = useRef<HTMLDivElement | null>(null);
  const scrollCueRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Preload active hero layers gracefully
  useEffect(() => {
    let active = true;
    let loadedCount = 0;
    const finish = () => {
      if (active) setLayersLoaded(true);
    };
    const safetyTimer = window.setTimeout(finish, 800);

    PRELOAD_SRCS.forEach((src) => {
      const img = new Image();
      img.onload = img.onerror = () => {
        loadedCount += 1;
        if (loadedCount >= PRELOAD_SRCS.length) {
          window.clearTimeout(safetyTimer);
          finish();
        }
      };
      img.src = src;
    });

    return () => {
      active = false;
      window.clearTimeout(safetyTimer);
    };
  }, []);

  // Bulletproof Vanilla Scroll Listener + rAF + Subtle, Gap-Free Layer Parallax
  useEffect(() => {
    let rafId: number | null = null;

    const getScrollProgress = (): number => {
      const hero = heroRef.current;
      if (!hero) return 0;

      const windowHeight = window.innerHeight || document.documentElement.clientHeight;
      const heroHeight = hero.offsetHeight;
      const maxScroll = Math.max(1, heroHeight - windowHeight);

      const rect = hero.getBoundingClientRect();
      const scrolledByRect = -rect.top;
      const windowScrollY =
        window.scrollY ||
        window.pageYOffset ||
        document.documentElement.scrollTop ||
        document.body.scrollTop ||
        0;

      const heroTop = hero.offsetTop;
      const effectiveDelta =
        Math.abs(scrolledByRect) > 0.5 ? scrolledByRect : windowScrollY - heroTop;

      return clamp(effectiveDelta / maxScroll, 0, 1);
    };

    const applyParallax = () => {
      rafId = null;
      const progress = getScrollProgress();
      const mobileScale = window.innerWidth < 768 ? 0.5 : 1;
      const p = progress * mobileScale;

      // Subtle, harmonious multi-depth parallax (14px to 48px — zero edge gaps, Malik stays grounded)
      if (layer1Ref.current) {
        layer1Ref.current.style.transform = `translate3d(0, ${(p * 14).toFixed(2)}px, 0) scale(${(1.03 + p * 0.04).toFixed(4)})`;
      }

      if (layer2Ref.current) {
        layer2Ref.current.style.transform = `translate3d(${(p * -28).toFixed(2)}px, ${(p * 22).toFixed(2)}px, 0) scale(${(1.03 + p * 0.03).toFixed(4)})`;
      }

      if (layer3Ref.current) {
        layer3Ref.current.style.transform = `translate3d(${(p * 32).toFixed(2)}px, ${(p * -20).toFixed(2)}px, 0) scale(${(1.02 + p * 0.04).toFixed(4)})`;
      }

      if (layer4Ref.current) {
        layer4Ref.current.style.transform = `translate3d(0, ${(p * 30).toFixed(2)}px, 0) scale(${(1.02 + p * 0.025).toFixed(4)})`;
      }

      if (layer5Ref.current) {
        layer5Ref.current.style.transform = `translate3d(0, ${(p * 40).toFixed(2)}px, 0) scale(${(1.02 + p * 0.035).toFixed(4)})`;
      }

      if (layer6Ref.current) {
        layer6Ref.current.style.transform = `translate3d(0, ${(p * 48).toFixed(2)}px, 0) scale(${(1.02 + p * 0.045).toFixed(4)})`;
      }

      if (layer7Ref.current) {
        layer7Ref.current.style.transform = `translate3d(0, ${(p * 46).toFixed(2)}px, 0) scale(${(1.02 + p * 0.055).toFixed(4)})`;
      }

      // Title, subtitle & CTAs remain strictly opacity: 1 from 0% to 60%, fading gently only after 60%
      if (heroTitleRef.current) {
        const fadeAfter60 = clamp((progress - 0.6) / 0.4, 0, 1);
        const titleOpacity = 1 - fadeAfter60 * 0.78;
        const titleY = fadeAfter60 * -32 * mobileScale;
        heroTitleRef.current.style.opacity = titleOpacity.toFixed(3);
        heroTitleRef.current.style.transform = `translate3d(0, ${titleY.toFixed(2)}px, 0)`;
      }

      // Fade scroll cue gently once scrolling starts
      if (scrollCueRef.current) {
        const cueOpacity = clamp(1 - progress * 5, 0, 1);
        scrollCueRef.current.style.opacity = cueOpacity.toFixed(3);
      }

      // 4 Floating Glassmorphic Journey Cards glide gently along the winding path
      CARD_LAYOUTS.forEach((cfg, idx) => {
        const cardEl = cardRefs.current[idx];
        if (!cardEl) return;
        const start = idx * 0.14;
        const localProgress = clamp((progress - start) / 0.35, 0, 1);
        const cardOpacity = 0.72 + localProgress * 0.28;
        const cardY = (1 - localProgress) * 20 - progress * (18 + idx * 6);
        const cardScale = 0.96 + localProgress * 0.05;

        cardEl.style.opacity = cardOpacity.toFixed(3);
        cardEl.style.transform = `translate3d(0, ${cardY.toFixed(2)}px, 0) scale(${cardScale.toFixed(4)}) rotate(${cfg.baseTilt}deg)`;
      });
    };

    const scheduleUpdate = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(applyParallax);
      }
    };

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    document.addEventListener('scroll', scheduleUpdate, { passive: true, capture: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    const unsubscribeLenis = subscribeScroll(scheduleUpdate);

    applyParallax();

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      document.removeEventListener('scroll', scheduleUpdate, { capture: true });
      window.removeEventListener('resize', scheduleUpdate);
      unsubscribeLenis();
    };
  }, []);

  const objPosClass = isMobile ? 'object-[49%_bottom]' : 'object-bottom';

  return (
    <section
      id="top"
      ref={heroRef}
      aria-label="Hero showcase"
      className="relative w-full h-[220vh] bg-[#9FC3DA]"
    >
      {/* Sticky full-bleed viewport locked to LTR so parallax alignment never flips in Arabic */}
      <div
        dir="ltr"
        className="sticky top-0 w-full h-screen overflow-hidden bg-gradient-to-b from-[#8AB6D4] via-[#E8D5B7] to-[#FAF7F2]"
      >
        {/* Subtle warm sky pulse veil while assets finish preloading */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 z-[95] flex items-center justify-center bg-gradient-to-b from-[#9EC3DA] via-[#EBD6B4] to-[#FAF7F2] transition-opacity duration-500 ${
            layersLoaded ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <div className="animate-sky-pulse flex flex-col items-center gap-4 text-center">
            <img
              src={SITE_INFO.logos.primary}
              alt={t(SITE_INFO.fullName)}
              referrerPolicy="no-referrer"
              className="h-11 sm:h-12 w-auto object-contain"
            />
            <span className="text-xs font-medium tracking-wider text-[#1A2433]/75">
              {t(UI_COPY.hero.loading)}
            </span>
          </div>
        </div>

        {/* LAYER 1 (z-10): Pure Sky & Sun */}
        <img
          ref={layer1Ref}
          src={HERO_LAYERS.sky.src}
          alt={t(HERO_LAYERS.sky.alt)}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-bottom will-change-transform pointer-events-none z-10 origin-bottom"
        />

        {/* LAYER 2 (z-20): Volumetric Golden Morning Clouds */}
        <img
          ref={layer2Ref}
          src={HERO_LAYERS.clouds.src}
          alt={t(HERO_LAYERS.clouds.alt)}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-bottom will-change-transform pointer-events-none z-20 origin-top"
        />

        {/* LAYER 3 (z-30): Soaring Coastal Birds & High Atmospheric Wisps */}
        <img
          ref={layer3Ref}
          src={HERO_LAYERS.birds.src}
          alt={t(HERO_LAYERS.birds.alt)}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-bottom will-change-transform pointer-events-none z-30"
        />

        {/* LAYER 4 (z-40): Far Atmospheric Mountains, Sea Bay & Coastal Village */}
        <img
          ref={layer4Ref}
          src={HERO_LAYERS.bayVillage.src}
          alt={t(HERO_LAYERS.bayVillage.alt)}
          referrerPolicy="no-referrer"
          className={`absolute inset-0 w-full h-full object-cover ${objPosClass} will-change-transform pointer-events-none z-40 origin-bottom`}
        />

        {/* LAYER 5 (z-50): Midground Rolling Hills, Cypress/Olive Trees & Upper Stone Path */}
        <img
          ref={layer5Ref}
          src={HERO_LAYERS.midHills.src}
          alt={t(HERO_LAYERS.midHills.alt)}
          referrerPolicy="no-referrer"
          className={`absolute inset-0 w-full h-full object-cover ${objPosClass} will-change-transform pointer-events-none z-50 origin-bottom`}
        />

        {/* LAYER 6 (z-[60]): Main Grassy Hillside, Winding Stone Pathway & Boulders */}
        <img
          ref={layer6Ref}
          src={HERO_LAYERS.mainPath.src}
          alt={t(HERO_LAYERS.mainPath.alt)}
          referrerPolicy="no-referrer"
          className={`absolute inset-0 w-full h-full object-cover ${objPosClass} will-change-transform pointer-events-none z-[60] origin-bottom`}
        />

        {/* LAYER 7 (z-[70]): Character Cutout — Malik Mehmetoğlu */}
        <img
          ref={layer7Ref}
          src={HERO_LAYERS.character.src}
          alt={t(HERO_LAYERS.character.alt)}
          referrerPolicy="no-referrer"
          className={`absolute inset-0 w-full h-full object-cover ${objPosClass} will-change-transform pointer-events-none z-[70] origin-bottom`}
        />

        {/* Restrained Bottom Seam Blend — strictly bottom 12% of viewport so Malik's legs & boots stay crisp */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[80] h-[12vh] bg-gradient-to-t from-[#FAF7F2] via-[#FAF7F2]/60 to-transparent"
        />

        {/* Soft Sunlit Scrim behind Upper-Left Headline for crisp legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 z-[80] h-[52%] w-[88%] md:w-[54%] bg-[radial-gradient(ellipse_at_18%_24%,rgba(250,247,242,0.52)_0%,rgba(250,247,242,0.16)_52%,rgba(250,247,242,0)_78%)]"
        />

        {/* INTERACTIVE OVERLAY (z-[90]): Crisp HTML/CSS/SVG Typography & 4 Floating Journey Cards */}
        <div className="relative z-[90] mx-auto h-full w-full max-w-[1440px] px-5 sm:px-8 lg:px-14">
          {/* Upper-Left Hero Typography Block */}
          <div
            ref={heroTitleRef}
            dir={isRtl ? 'rtl' : 'ltr'}
            className="pt-24 sm:pt-28 md:pt-32 lg:pt-36 max-w-[330px] sm:max-w-[440px] lg:max-w-[520px] will-change-transform"
          >
            <h1 className="font-display text-[2.65rem] leading-[0.98] sm:text-6xl lg:text-[4.5rem] font-semibold tracking-[-0.02em] text-[#1A2433] drop-shadow-[0_2px_18px_rgba(255,252,246,0.55)]">
              {t(SITE_INFO.fullName)}
            </h1>

            <p className="mt-3.5 sm:mt-4 text-base sm:text-lg lg:text-[1.2rem] font-medium text-[#1A2433]/90 leading-relaxed max-w-[42ch] drop-shadow-[0_1px_10px_rgba(255,252,246,0.65)]">
              {t(SITE_INFO.roleSubtitle)}
            </p>

            <div className="mt-6 sm:mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => smoothScrollTo('work')}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#C46243] px-6 py-3 text-sm font-semibold text-[#FFFDF9] shadow-[0_10px_26px_-8px_rgba(196,98,67,0.65)] transition-colors duration-200 hover:bg-[#B25336] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A2433] focus-visible:ring-offset-2 whitespace-nowrap cursor-pointer"
              >
                <span>{t(UI_COPY.hero.primaryCta)}</span>
                {isRtl ? (
                  <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
                ) : (
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                )}
              </button>

              <a
                href={SITE_INFO.cvPdfUrl}
                download="Malik_Mehmetoglu_CV.pdf"
                className="inline-flex items-center gap-1.5 rounded-full bg-white/60 px-4 py-2.5 text-sm font-semibold text-[#1A2433] backdrop-blur-md border border-white/80 transition-colors duration-200 hover:bg-white/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B7A9E] whitespace-nowrap cursor-pointer"
              >
                {t(UI_COPY.hero.secondaryCta)}
              </a>
            </div>
          </div>

          {/* Desktop & Tablet: 4 Floating Glassmorphic Journey Cards climbing the winding stone path */}
          {JOURNEY_CARDS.map((card, index) => (
            <div
              key={card.id}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              className={`absolute z-[90] hidden md:block will-change-transform ${CARD_LAYOUTS[index].positionClass}`}
            >
              <button
                type="button"
                onClick={() => smoothScrollTo(card.targetSection)}
                dir={isRtl ? 'rtl' : 'ltr'}
                className="hero-glass-card group block w-[188px] lg:w-[214px] rounded-2xl px-4 py-3.5 text-start transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C46243] focus-visible:ring-offset-2 cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold tracking-wide text-[#1A2433] leading-snug">
                    {t(card.title)}
                  </span>
                  <span className="text-[#C46243] opacity-70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:opacity-100">
                    {isRtl ? (
                      <ArrowLeft className="h-3.5 w-3.5" />
                    ) : (
                      <ArrowRight className="h-3.5 w-3.5" />
                    )}
                  </span>
                </div>
                <JourneyCardIllustration id={card.id} />
              </button>
            </div>
          ))}

          {/* Mobile: Compact Glassmorphic Journey Grid neatly anchored above bottom fade */}
          <div
            dir={isRtl ? 'rtl' : 'ltr'}
            className="md:hidden absolute inset-x-4 bottom-5 z-[90] grid grid-cols-2 gap-2.5"
          >
            {JOURNEY_CARDS.map((card) => (
              <button
                key={card.id}
                type="button"
                onClick={() => smoothScrollTo(card.targetSection)}
                className="hero-glass-card flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-start text-xs font-semibold text-[#1A2433] min-h-[44px] active:scale-[0.98] transition-transform cursor-pointer"
              >
                <span className="leading-tight">{t(card.title)}</span>
                {isRtl ? (
                  <ArrowLeft className="h-3.5 w-3.5 shrink-0 text-[#C46243]" />
                ) : (
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#C46243]" />
                )}
              </button>
            ))}
          </div>

          {/* Gentle Scroll Prompt (Desktop) */}
          <div
            ref={scrollCueRef}
            className="pointer-events-none hidden md:flex items-center gap-2 absolute bottom-6 left-8 lg:left-14 text-xs font-medium tracking-wide text-[#1A2433]/80"
          >
            <ArrowDown className="h-3.5 w-3.5 text-[#C46243] animate-bounce" />
            <span>{t(UI_COPY.hero.scrollCue)}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
