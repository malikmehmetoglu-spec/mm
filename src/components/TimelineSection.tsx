import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import {
  TIMELINE,
  UI_COPY,
  type ExperienceTrack,
} from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';

export function TimelineSection() {
  const { lang, isRtl, t } = useLanguage();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progressRailRef = useRef<HTMLDivElement | null>(null);
  const [activeTrack, setActiveTrack] = useState<ExperienceTrack>('media');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    [TIMELINE[0].id]: true,
  });

  const visibleItems = useMemo(
    () => TIMELINE.filter((item) => item.track === activeTrack),
    [activeTrack]
  );

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      if (progressRailRef.current) {
        progressRailRef.current.style.transform = 'scaleY(1)';
      }
      return;
    }

    let rafId = 0;
    let currentScale = 0;

    const tick = () => {
      const track = trackRef.current;
      const rail = progressRailRef.current;
      if (track && rail) {
        const rect = track.getBoundingClientRect();
        const startY = window.innerHeight * 0.72;
        const raw = Math.min(
          1,
          Math.max(0, (startY - rect.top) / Math.max(1, rect.height))
        );
        currentScale += (raw - currentScale) * 0.14;
        rail.style.transform = `scaleY(${currentScale.toFixed(4)})`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [activeTrack]);

  const toggleItem = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const trackTabs: { id: ExperienceTrack; label: string }[] = [
    { id: 'media', label: t(UI_COPY.timeline.tabs.media) },
    { id: 'training', label: t(UI_COPY.timeline.tabs.training) },
    { id: 'remote', label: t(UI_COPY.timeline.tabs.remote) },
  ];

  return (
    <section
      id="timeline"
      className="relative linen-section py-24 md:py-32 px-5 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1160px]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#C46243] mb-3.5">
              {t(UI_COPY.timeline.eyebrow)}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.12] tracking-[-0.015em] text-[#1A2433]">
              {t(UI_COPY.timeline.heading)}
            </h2>
          </div>

          {/* 3 Experience Track Tabs from CV (Media & Design, Training, Remote) */}
          <div
            role="tablist"
            aria-label="Filter career track"
            className="inline-flex flex-wrap items-center gap-1 rounded-2xl sm:rounded-full bg-[#1A2433]/[0.05] p-1 self-start lg:self-auto"
          >
            {trackTabs.map((tab) => {
              const isSelected = activeTrack === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => setActiveTrack(tab.id)}
                  className={`relative rounded-xl sm:rounded-full px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C46243] ${
                    isSelected ? 'text-[#FFFDF9]' : 'text-[#5A6577] hover:text-[#1A2433]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="timelineTrackPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-xl sm:rounded-full bg-[#1A2433]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Vertical Timeline with Scroll-Linked Terracotta Progress Line */}
        <div ref={trackRef} className="relative mt-14 md:mt-16">
          {/* Background hairline rail */}
          <div
            aria-hidden="true"
            className={`absolute top-2 bottom-2 w-[2px] bg-[#1A2433]/10 ${
              isRtl ? 'right-[11px] sm:right-[15px]' : 'left-[11px] sm:left-[15px]'
            }`}
          />

          {/* Terracotta Rust animated progress rail */}
          <div
            ref={progressRailRef}
            aria-hidden="true"
            style={{ transform: 'scaleY(0)' }}
            className={`absolute top-2 bottom-2 w-[2px] origin-top bg-[#C46243] will-change-transform ${
              isRtl ? 'right-[11px] sm:right-[15px]' : 'left-[11px] sm:left-[15px]'
            }`}
          />

          <div className="space-y-7 md:space-y-8">
            {visibleItems.map((item, idx) => {
              const isOpen = Boolean(expandedIds[item.id]);
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: Math.min(idx * 0.04, 0.24),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`relative ${
                    isRtl ? 'pr-9 sm:pr-12' : 'pl-9 sm:pl-12'
                  }`}
                >
                  {/* Milestone Node Marker */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-6 h-3.5 w-3.5 rounded-full border-2 border-[#C46243] transition-colors duration-200 ${
                      isOpen ? 'bg-[#C46243]' : 'bg-[#FAF7F2]'
                    } ${
                      isRtl ? 'right-[5px] sm:right-[9px]' : 'left-[5px] sm:left-[9px]'
                    }`}
                  />

                  <div className="glass-card rounded-2xl p-6 sm:p-7 transition-shadow duration-200 hover:shadow-[0_18px_36px_-18px_rgba(26,36,51,0.14)]">
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                      <div>
                        <span className="font-mono-tabular text-xs font-medium text-[#C46243]">
                          {t(item.dateRange)}
                        </span>
                        <h3 className="mt-1 font-display text-2xl sm:text-[1.6rem] font-semibold text-[#1A2433] leading-snug">
                          {t(item.role)}
                        </h3>
                      </div>

                      <div className="text-xs sm:text-sm text-[#5A6577] shrink-0">
                        <span className="font-semibold text-[#1A2433]">
                          {t(item.organization)}
                        </span>
                        <span className="mx-1.5 text-[#1A2433]/25" aria-hidden="true">·</span>
                        <span>{t(item.location)}</span>
                      </div>
                    </div>

                    <p className="mt-3 text-sm sm:text-[15px] leading-[1.75] text-[#5A6577] max-w-3xl">
                      {t(item.summary)}
                    </p>

                    {/* Expandable Responsibilities Accordion */}
                    <div className="mt-4 pt-3 border-t border-[#1A2433]/[0.08]">
                      <button
                        type="button"
                        onClick={() => toggleItem(item.id)}
                        aria-expanded={isOpen}
                        className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#2B7A9E] hover:text-[#1A2433] transition-colors py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B7A9E] rounded cursor-pointer"
                      >
                        <span>
                          {isOpen
                            ? t(UI_COPY.timeline.hideAchievements)
                            : t(UI_COPY.timeline.showAchievements)}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                            className="overflow-hidden"
                          >
                            <ul className="mt-3 space-y-2 pb-1">
                              {item.achievements[lang].map((ach, i) => (
                                <li
                                  key={i}
                                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#1A2433]/88"
                                >
                                  <span
                                    aria-hidden="true"
                                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C46243]/80"
                                  />
                                  <span>{ach}</span>
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
