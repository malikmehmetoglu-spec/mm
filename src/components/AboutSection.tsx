import React from 'react';
import { motion } from 'framer-motion';
import { Download } from 'lucide-react';
import { ABOUT_STATS, LANGUAGES, SITE_INFO, UI_COPY } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';

export function AboutSection() {
  const { t } = useLanguage();

  return (
    <section
      id="about"
      className="relative linen-section py-24 md:py-32 px-5 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1160px]">
        {/* Editorial Two-Column Profile */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-semibold tracking-[0.14em] text-[#C46243] mb-4">
              {t(UI_COPY.about.eyebrow)}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold leading-[1.12] tracking-[-0.015em] text-[#1A2433]">
              {t(UI_COPY.about.heading)}
            </h2>
            <div className="mt-7 h-[2px] w-14 bg-[#C46243]/75" />

            {/* Clean Unboxed Nationality, Languages & CV Download */}
            <div className="mt-7 space-y-3 text-sm text-[#5A6577]">
              <div>
                <span className="font-semibold text-[#1A2433]">
                  {t(UI_COPY.about.nationalityLabel)}:
                </span>{' '}
                <span>{t(SITE_INFO.nationality)}</span>
              </div>
              <div>
                <span className="font-semibold text-[#1A2433]">
                  {t(UI_COPY.about.languagesLabel)}:
                </span>{' '}
                <span>
                  {LANGUAGES.map((l) => `${t(l.name)} (${t(l.level)})`).join(' · ')}
                </span>
              </div>
            </div>

            <div className="mt-6">
              <a
                href={SITE_INFO.cvPdfUrl}
                download="Malik_Mehmetoglu_CV.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-[#1A2433]/18 bg-white/80 px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#1A2433] transition-colors duration-200 hover:border-[#C46243] hover:text-[#C46243] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C46243] whitespace-nowrap"
              >
                <Download className="h-4 w-4" />
                <span>{t(UI_COPY.about.downloadCv)}</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <p className="text-lg sm:text-[1.18rem] leading-[1.75] text-[#1A2433] font-normal">
              {t(UI_COPY.about.lead)}
            </p>
            <p className="text-[15px] sm:text-base leading-[1.8] text-[#5A6577]">
              {t(UI_COPY.about.body)}
            </p>
          </motion.div>
        </div>

        {/* Full-Width Editorial Stat Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 md:mt-20 pt-10 border-t border-[#1A2433]/10 grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10"
        >
          {ABOUT_STATS.map((stat, idx) => (
            <div key={idx} className="space-y-1.5">
              <div className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-[#1A2433] tabular-nums">
                {stat.value}
              </div>
              <div className="text-sm font-semibold text-[#1A2433]">
                {t(stat.label)}
              </div>
              <div className="text-xs leading-relaxed text-[#5A6577]">
                {t(stat.detail)}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
