import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { EDUCATION, UI_COPY } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';

export function EducationSection() {
  const { t } = useLanguage();

  return (
    <section
      id="education"
      className="relative sage-section py-24 md:py-32 px-5 sm:px-8 lg:px-12 border-y border-[#1A2433]/[0.06]"
    >
      <div className="mx-auto max-w-[1160px]">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-xs font-semibold tracking-[0.14em] text-[#2B7A9E] mb-3.5">
            {t(UI_COPY.education.eyebrow)}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.12] tracking-[-0.015em] text-[#1A2433]">
            {t(UI_COPY.education.heading)}
          </h2>
          <p className="mt-4 text-[15px] sm:text-base leading-[1.75] text-[#5A6577]">
            {t(UI_COPY.education.subtitle)}
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {EDUCATION.map((edu, index) => (
            <motion.article
              key={edu.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="glass-card relative overflow-hidden rounded-2xl p-7 lg:p-8 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1"
            >
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px]"
                style={{ backgroundColor: edu.accentColor }}
              />

              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono-tabular text-sm font-semibold text-[#C46243]">
                    {edu.year}
                  </span>
                  <GraduationCap
                    className="h-5 w-5 text-[#2B7A9E]/75 shrink-0"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-4 font-display text-2xl sm:text-[1.6rem] font-semibold leading-snug text-[#1A2433]">
                  {t(edu.degree)}
                </h3>

                <div className="mt-2 text-xs sm:text-sm text-[#5A6577]">
                  <span className="font-semibold text-[#1A2433]">
                    {t(edu.institution)}
                  </span>
                  <span className="mx-1.5 text-[#1A2433]/25" aria-hidden="true">·</span>
                  <span>{t(edu.location)}</span>
                </div>
              </div>

              <p className="mt-6 pt-5 border-t border-[#1A2433]/10 text-sm leading-[1.75] text-[#5A6577]">
                {t(edu.summary)}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
