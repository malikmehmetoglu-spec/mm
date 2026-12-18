import React from 'react';
import { motion } from 'framer-motion';
import { SERVICES, UI_COPY } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';

export function ServicesSection() {
  const { lang, t } = useLanguage();

  return (
    <section
      id="services"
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
            {t(UI_COPY.services.eyebrow)}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.12] tracking-[-0.015em] text-[#1A2433]">
            {t(UI_COPY.services.heading)}
          </h2>
          <p className="mt-4 text-[15px] sm:text-base leading-[1.75] text-[#5A6577]">
            {t(UI_COPY.services.subtitle)}
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {SERVICES.map((service, index) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="glass-card group relative overflow-hidden rounded-2xl p-7 lg:p-8 transition-transform duration-200 hover:-translate-y-1.5 flex flex-col justify-between"
            >
              {/* Tactile Accent Top Border */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px]"
                style={{ backgroundColor: service.accentColor }}
              />

              <div>
                <div className="font-mono-tabular text-xs font-medium text-[#5A6577]">
                  {service.number}.
                </div>
                <h3 className="mt-3 font-display text-2xl sm:text-[1.65rem] font-semibold leading-snug text-[#1A2433]">
                  {t(service.title)}
                </h3>
                <p className="mt-3.5 text-sm sm:text-[15px] leading-[1.7] text-[#5A6577]">
                  {t(service.summary)}
                </p>
              </div>

              <ul className="mt-7 pt-6 border-t border-[#1A2433]/10 space-y-2.5">
                {service.deliverables[lang].map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-[#1A2433]/88 leading-snug"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: service.accentColor }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
