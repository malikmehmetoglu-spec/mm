import React from 'react';
import { motion } from 'framer-motion';
import {
  CORE_SKILLS,
  LANGUAGES,
  SOFTWARE_SKILLS,
  UI_COPY,
} from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';

export function SkillsSection() {
  const { t, isRtl } = useLanguage();

  return (
    <section
      id="skills"
      className="relative linen-section py-24 md:py-32 px-5 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1160px]">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-xs font-semibold tracking-[0.14em] text-[#C46243] mb-3.5">
            {t(UI_COPY.skills.eyebrow)}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.12] tracking-[-0.015em] text-[#1A2433]">
            {t(UI_COPY.skills.heading)}
          </h2>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Computer & Design Software Proficiency Bars */}
          <div className="lg:col-span-6 glass-card rounded-3xl p-7 sm:p-8">
            <h3 className="font-display text-2xl font-semibold text-[#1A2433] mb-6">
              {t(UI_COPY.skills.softwareHeading)}
            </h3>

            <div className="space-y-4.5">
              {SOFTWARE_SKILLS.map((skill, idx) => (
                <div key={skill.name}>
                  <div className="flex items-baseline justify-between gap-3 mb-1.5">
                    <div className="flex items-baseline gap-2 min-w-0">
                      <span className="text-sm font-semibold text-[#1A2433]">
                        {skill.name}
                      </span>
                      <span className="text-xs text-[#5A6577] truncate">
                        · {t(skill.category)}
                      </span>
                    </div>
                    <span className="font-mono-tabular text-xs font-medium text-[#2B7A9E] shrink-0">
                      {skill.level}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-[#1A2433]/10 overflow-hidden">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.7,
                        delay: idx * 0.04,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      style={{
                        width: `${skill.level}%`,
                        transformOrigin: isRtl ? 'right' : 'left',
                      }}
                      className={`h-full rounded-full ${
                        idx % 3 === 0
                          ? 'bg-[#C46243]'
                          : idx % 3 === 1
                          ? 'bg-[#2B7A9E]'
                          : 'bg-[#D69B46]'
                      }`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Core Professional Skills (8) + Spoken Languages (3) */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <h3 className="font-display text-2xl font-semibold text-[#1A2433] mb-5">
                {t(UI_COPY.skills.coreHeading)}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 pt-2 border-t border-[#1A2433]/12">
                {CORE_SKILLS.map((skill, index) => (
                  <motion.div
                    key={skill.id}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.45,
                      delay: index * 0.03,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="pb-4 border-b border-[#1A2433]/[0.08]"
                  >
                    <div className="text-sm sm:text-[15px] font-semibold text-[#1A2433]">
                      {t(skill.title)}
                    </div>
                    <div className="mt-1 text-xs sm:text-[13px] leading-relaxed text-[#5A6577]">
                      {t(skill.detail)}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Spoken Languages */}
            <div className="rounded-2xl bg-[#F2F5F0] p-6 sm:p-7 border border-[#1A2433]/[0.07]">
              <h3 className="font-display text-xl font-semibold text-[#1A2433] mb-4">
                {t(UI_COPY.skills.languagesHeading)}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {LANGUAGES.map((item) => (
                  <div key={item.name.en} className="space-y-1">
                    <div className="text-sm font-semibold text-[#1A2433]">
                      {t(item.name)}
                    </div>
                    <div className="text-xs font-medium text-[#2B7A9E]">
                      {t(item.level)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
