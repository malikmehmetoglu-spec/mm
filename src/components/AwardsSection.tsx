import React, { useMemo, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import { Award, BookOpen, ChevronDown } from 'lucide-react';
import {
  AWARDS,
  UI_COPY,
  type AwardItem,
  type RecognitionType,
} from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';

type AwardFilter = 'all' | RecognitionType;

function CertificatePreviewCard({ item }: { item: AwardItem }) {
  const { t } = useLanguage();

  if (item.previewImageUrl) {
    return (
      <div className="w-[300px] overflow-hidden rounded-2xl bg-[#FFFDF9] border border-[#1A2433]/12 shadow-[0_24px_56px_-18px_rgba(26,36,51,0.28)]">
        <img
          src={item.previewImageUrl}
          alt={t(item.title)}
          referrerPolicy="no-referrer"
          className="h-44 w-full object-cover"
        />
        <div className="p-4">
          <div className="text-xs font-semibold text-[#1A2433]">{t(item.title)}</div>
          <div className="mt-1 text-[11px] text-[#5A6577]">{t(item.issuer)}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full sm:w-[330px] rounded-2xl bg-[#FFFDF9] p-5 border border-[#1A2433]/12 shadow-[0_24px_56px_-18px_rgba(26,36,51,0.24)] relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1"
        style={{ backgroundColor: item.accentColor }}
      />

      <div className="flex items-start justify-between gap-3">
        <div className="text-[11px] font-mono-tabular text-[#5A6577]">
          {item.credentialCode}
        </div>
        <div
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
          style={{
            backgroundColor: `${item.accentColor}1A`,
            color: item.accentColor,
          }}
        >
          {item.type === 'award' ? (
            <Award className="h-4 w-4" />
          ) : (
            <BookOpen className="h-4 w-4" />
          )}
        </div>
      </div>

      <h4 className="mt-3 font-display text-xl font-semibold leading-snug text-[#1A2433]">
        {t(item.title)}
      </h4>
      <div className="mt-1 text-xs font-medium text-[#2B7A9E]">
        {t(item.issuer)}
      </div>

      <p className="mt-3 pt-3 border-t border-[#1A2433]/10 text-xs leading-relaxed text-[#5A6577]">
        {t(item.summary)}
      </p>
    </div>
  );
}

export function AwardsSection() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<AwardFilter>('all');
  const [hoveredItem, setHoveredItem] = useState<AwardItem | null>(null);
  const [openMobileId, setOpenMobileId] = useState<string | null>(null);

  const visibleRows = useMemo(() => {
    if (filter === 'all') return AWARDS;
    return AWARDS.filter((row) => row.type === filter);
  }, [filter]);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, { stiffness: 220, damping: 28, mass: 0.35 });
  const springY = useSpring(pointerY, { stiffness: 220, damping: 28, mass: 0.35 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const cardWidth = 346;
    const cardHeight = 230;
    const rawX = e.clientX + 24;
    const rawY = e.clientY - 40;
    const clampedX = Math.min(rawX, window.innerWidth - cardWidth - 16);
    const clampedY = Math.max(84, Math.min(rawY, window.innerHeight - cardHeight - 16));
    pointerX.set(clampedX);
    pointerY.set(clampedY);
  };

  const tabs: { id: AwardFilter; label: string }[] = [
    { id: 'all', label: t(UI_COPY.awards.filters.all) },
    { id: 'award', label: t(UI_COPY.awards.filters.award) },
    { id: 'course', label: t(UI_COPY.awards.filters.course) },
  ];

  return (
    <section
      id="awards"
      className="relative sage-section py-24 md:py-32 px-5 sm:px-8 lg:px-12 border-y border-[#1A2433]/[0.06]"
    >
      <div className="mx-auto max-w-[1160px]" onMouseMove={handleMouseMove}>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-[#2B7A9E] mb-3.5">
              {t(UI_COPY.awards.eyebrow)}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.12] tracking-[-0.015em] text-[#1A2433]">
              {t(UI_COPY.awards.heading)}
            </h2>
            <p className="mt-2.5 text-xs sm:text-sm text-[#5A6577]">
              {t(UI_COPY.awards.subtitle)}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter achievements and courses"
            className="inline-flex items-center gap-1 rounded-full bg-[#1A2433]/[0.05] p-1 self-start lg:self-auto"
          >
            {tabs.map((tab) => {
              const isSelected = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`relative rounded-full px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C46243] ${
                    isSelected ? 'text-[#FFFDF9]' : 'text-[#5A6577] hover:text-[#1A2433]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="awardsFilterPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#1A2433]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Editorial Table Header (Desktop) */}
        <div className="mt-12 hidden md:grid grid-cols-12 gap-4 pb-3 border-b border-[#1A2433]/15 text-xs font-semibold text-[#5A6577]">
          <div className="col-span-2">{t(UI_COPY.awards.columns.year)}</div>
          <div className="col-span-5">{t(UI_COPY.awards.columns.title)}</div>
          <div className="col-span-3">{t(UI_COPY.awards.columns.issuer)}</div>
          <div className="col-span-2 text-end">{t(UI_COPY.awards.columns.type)}</div>
        </div>

        {/* Rows */}
        <div className="mt-4 md:mt-0 divide-y divide-[#1A2433]/10 border-b border-[#1A2433]/10">
          {visibleRows.map((item) => {
            const isMobileOpen = openMobileId === item.id;
            const typeLabel =
              item.type === 'award'
                ? t(UI_COPY.awards.types.award)
                : t(UI_COPY.awards.types.course);

            return (
              <div
                key={item.id}
                onMouseEnter={() => setHoveredItem(item)}
                onMouseLeave={() =>
                  setHoveredItem((curr) => (curr?.id === item.id ? null : curr))
                }
                className="group transition-colors duration-150 hover:bg-white/60"
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenMobileId((prev) => (prev === item.id ? null : item.id))
                  }
                  aria-expanded={isMobileOpen}
                  className="w-full py-5 px-2 sm:px-3 text-start grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C46243] rounded-lg cursor-pointer"
                >
                  <div className="md:col-span-2 flex items-center justify-between md:block">
                    <span className="font-mono-tabular text-sm font-medium text-[#5A6577] group-hover:text-[#C46243] transition-colors">
                      {item.year === 'Course' ? item.credentialCode : item.year}
                    </span>
                    <span className="md:hidden inline-flex items-center gap-1 text-xs font-medium text-[#2B7A9E]">
                      <span>{typeLabel}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          isMobileOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </span>
                  </div>

                  <div className="md:col-span-5 font-display text-xl sm:text-[1.35rem] font-semibold text-[#1A2433] group-hover:text-[#C46243] transition-colors">
                    {t(item.title)}
                  </div>

                  <div className="md:col-span-3 text-sm text-[#5A6577]">
                    {t(item.issuer)}
                  </div>

                  <div
                    className={`hidden md:block md:col-span-2 text-end text-xs font-semibold tracking-wide ${
                      item.type === 'award' ? 'text-[#C46243]' : 'text-[#2B7A9E]'
                    }`}
                  >
                    {typeLabel}
                  </div>
                </button>

                {/* Inline Preview (Mobile tap) */}
                <AnimatePresence initial={false}>
                  {isMobileOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden px-2 pb-5 md:hidden"
                    >
                      <CertificatePreviewCard item={item} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>

      {/* Desktop Smooth Cursor-Following Floating Card */}
      <AnimatePresence>
        {hoveredItem && (
          <motion.div
            key={hoveredItem.id}
            style={{ x: springX, y: springY }}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none fixed left-0 top-0 z-[110] hidden md:block will-change-transform"
          >
            <CertificatePreviewCard item={hoveredItem} />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
