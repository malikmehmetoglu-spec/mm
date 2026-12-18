import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import {
  PROJECTS,
  UI_COPY,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import { ProjectArtwork } from './ProjectArtwork';

type FilterValue = 'all' | ProjectCategory;

export function PortfolioSection() {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<FilterValue>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  useEffect(() => {
    setActiveSlideIndex(0);
  }, [selectedProject?.id]);

  // Close modal with Escape key and lock background scroll while open
  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  const filterTabs: { id: FilterValue; label: string }[] = [
    { id: 'all', label: t(UI_COPY.work.filters.all) },
    { id: 'graphic-design', label: t(UI_COPY.work.filters.graphicDesign) },
    { id: 'web-apps', label: t(UI_COPY.work.filters.webApps) },
  ];

  const getCategoryLabel = (cat: ProjectCategory) =>
    cat === 'graphic-design'
      ? t(UI_COPY.work.filters.graphicDesign)
      : t(UI_COPY.work.filters.webApps);

  return (
    <section
      id="work"
      className="relative linen-section py-24 md:py-32 px-5 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1160px]">
        {/* Header + Animated Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#C46243] mb-3.5">
              {t(UI_COPY.work.eyebrow)}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.12] tracking-[-0.015em] text-[#1A2433]">
              {t(UI_COPY.work.heading)}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            className="inline-flex items-center gap-1 rounded-full bg-[#1A2433]/[0.05] p-1 self-start md:self-auto"
          >
            {filterTabs.map((tab) => {
              const isSelected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => setActiveFilter(tab.id)}
                  className={`relative rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C46243] ${
                    isSelected ? 'text-[#FFFDF9]' : 'text-[#5A6577] hover:text-[#1A2433]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="portfolioFilterPill"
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

        {/* Asymmetric Editorial Bento/Masonry Grid */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-7"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              // Create varied editorial column spans across the grid
              const colSpanClass =
                activeFilter === 'all'
                  ? idx === 0
                    ? 'md:col-span-7'
                    : idx === 1
                    ? 'md:col-span-5'
                    : idx === 2
                    ? 'md:col-span-5'
                    : idx === 3
                    ? 'md:col-span-7'
                    : idx === 4
                    ? 'md:col-span-6'
                    : 'md:col-span-6'
                  : idx === 0
                  ? 'md:col-span-7'
                  : idx === 1
                  ? 'md:col-span-5'
                  : 'md:col-span-12';

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                  className={`${colSpanClass} group`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="glass-card block w-full h-full overflow-hidden rounded-2xl text-start transition-all duration-250 hover:-translate-y-1 hover:shadow-[0_22px_44px_-18px_rgba(26,36,51,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C46243] cursor-pointer"
                  >
                    <ProjectArtwork
                      styleType={project.artworkStyle}
                      accentColor={project.accentColor}
                      surfaceTint={project.surfaceTint}
                      imageUrl={project.imageUrl}
                      alt={t(project.title)}
                      className="h-[240px] sm:h-[268px] w-full border-b border-[#1A2433]/[0.06]"
                    />

                    <div className="p-6 sm:p-7">
                      {/* Clean unboxed metadata with typographic separator */}
                      <div className="flex items-center justify-between gap-3 text-xs text-[#5A6577]">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-[#2B7A9E]">
                            {getCategoryLabel(project.category)}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono-tabular">{project.year}</span>
                        </div>
                        <span className="inline-flex items-center gap-1 font-medium text-[#C46243] opacity-85 transition-transform duration-200 group-hover:translate-x-0.5">
                          <span>{t(UI_COPY.work.viewCaseStudy)}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </span>
                      </div>

                      <h3 className="mt-2.5 font-display text-2xl sm:text-[1.7rem] font-semibold leading-snug text-[#1A2433] group-hover:text-[#C46243] transition-colors">
                        {t(project.title)}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-[#5A6577]">
                        {t(project.subtitle)}
                      </p>
                    </div>
                  </button>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Direct Links to Behance & Freepik Full Portfolios */}
        <div className="mt-10 pt-7 border-t border-[#1A2433]/10 flex flex-wrap items-center justify-between gap-4 text-sm text-[#5A6577]">
          <span>{t(UI_COPY.work.externalPrompt)}</span>
          <div className="flex items-center gap-6">
            <a
              href="https://www.behance.net/malik_mehmetoglu"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-1.5 font-semibold text-[#1A2433] hover:text-[#C46243] transition-colors"
            >
              <span>Behance</span>
              <ArrowUpRight className="h-4 w-4 text-[#C46243] transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a
              href="https://www.freepik.com/author/malekomega"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-1.5 font-semibold text-[#1A2433] hover:text-[#2B7A9E] transition-colors"
            >
              <span>Freepik</span>
              <ArrowUpRight className="h-4 w-4 text-[#2B7A9E] transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-[#1A2433]/55 backdrop-blur-sm p-4 sm:p-6 overflow-y-auto"
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.98 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative my-auto w-full max-w-[920px] max-h-[90vh] overflow-y-auto rounded-3xl bg-[#FAF7F2] border border-white/80 shadow-[0_32px_80px_-20px_rgba(26,36,51,0.35)]"
            >
              {/* Sticky Top Close Bar */}
              <div className="sticky top-0 z-20 flex items-center justify-between gap-4 bg-[#FAF7F2]/92 backdrop-blur-md px-6 sm:px-8 py-4 border-b border-[#1A2433]/10">
                <div className="flex items-center gap-2 text-xs text-[#5A6577]">
                  <span className="font-medium text-[#2B7A9E]">
                    {getCategoryLabel(selectedProject.category)}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-tabular">{selectedProject.year}</span>
                  <span aria-hidden="true">·</span>
                  <span>{t(selectedProject.client)}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label={t(UI_COPY.work.modal.close)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/80 border border-[#1A2433]/10 text-[#1A2433] transition-colors hover:bg-[#1A2433] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C46243] cursor-pointer"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>

              <div className="p-6 sm:p-8 lg:p-10 space-y-8">
                {/* Title & Subtitle */}
                <div>
                  <h3
                    id="case-study-title"
                    className="font-display text-3xl sm:text-4xl font-semibold text-[#1A2433] leading-tight"
                  >
                    {t(selectedProject.title)}
                  </h3>
                  <p className="mt-2 text-base text-[#5A6577]">
                    {t(selectedProject.subtitle)}
                  </p>
                </div>

                {/* Interactive Gallery Showcase */}
                <div className="space-y-3">
                  <ProjectArtwork
                    styleType={selectedProject.artworkStyle}
                    accentColor={selectedProject.accentColor}
                    surfaceTint={selectedProject.surfaceTint}
                    imageUrl={
                      selectedProject.gallery[activeSlideIndex]?.imageUrl ??
                      selectedProject.imageUrl
                    }
                    variant={selectedProject.gallery[activeSlideIndex]?.variant ?? 'primary'}
                    alt={t(selectedProject.gallery[activeSlideIndex]?.label ?? selectedProject.title)}
                    className="h-[250px] sm:h-[320px] w-full rounded-2xl border border-[#1A2433]/10"
                  />

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                    <p className="text-xs sm:text-sm text-[#5A6577]">
                      {t(selectedProject.gallery[activeSlideIndex].caption)}
                    </p>
                    <div className="flex items-center gap-1.5 shrink-0">
                      {selectedProject.gallery.map((slide, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setActiveSlideIndex(idx)}
                          className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                            activeSlideIndex === idx
                              ? 'bg-[#1A2433] text-[#FFFDF9]'
                              : 'bg-white/75 text-[#5A6577] border border-[#1A2433]/10 hover:text-[#1A2433]'
                          }`}
                        >
                          0{idx + 1}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Overview, Challenge, Solution */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-7 pt-2 border-t border-[#1A2433]/10">
                  <div className="md:col-span-7 space-y-6">
                    <div>
                      <h4 className="text-xs font-semibold tracking-[0.12em] text-[#C46243] mb-2">
                        {t(UI_COPY.work.modal.overview)}
                      </h4>
                      <p className="text-[15px] leading-[1.75] text-[#1A2433]">
                        {t(selectedProject.overview)}
                      </p>
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold tracking-[0.12em] text-[#5A6577] mb-2">
                        {t(UI_COPY.work.modal.challenge)}
                      </h4>
                      <p className="text-sm sm:text-[15px] leading-[1.75] text-[#5A6577]">
                        {t(selectedProject.challenge)}
                      </p>
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold tracking-[0.12em] text-[#2B7A9E] mb-2">
                        {t(UI_COPY.work.modal.solution)}
                      </h4>
                      <p className="text-sm sm:text-[15px] leading-[1.75] text-[#1A2433]/90">
                        {t(selectedProject.solution)}
                      </p>
                    </div>
                  </div>

                  {/* Right Sidebar: Key Result & Tools */}
                  <div className="md:col-span-5 space-y-6">
                    <div className="rounded-2xl bg-[#F2F5F0] p-5 sm:p-6 border border-[#1A2433]/8">
                      <h4 className="text-xs font-semibold tracking-[0.12em] text-[#C46243] mb-2">
                        {t(UI_COPY.work.modal.keyResult)}
                      </h4>
                      <p className="font-display text-xl font-semibold leading-snug text-[#1A2433]">
                        {t(selectedProject.keyResult)}
                      </p>
                    </div>

                    <div className="pt-2">
                      <h4 className="text-xs font-semibold tracking-[0.12em] text-[#5A6577] mb-3">
                        {t(UI_COPY.work.modal.tools)}
                      </h4>
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-sm text-[#1A2433]">
                        {selectedProject.tools.map((tool, i) => (
                          <React.Fragment key={tool}>
                            <span>{tool}</span>
                            {i < selectedProject.tools.length - 1 && (
                              <span className="text-[#1A2433]/25" aria-hidden="true">·</span>
                            )}
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
