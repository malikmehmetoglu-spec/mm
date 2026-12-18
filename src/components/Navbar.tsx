import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { SITE_INFO, UI_COPY } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import { smoothScrollTo } from '../utils/smoothScroll';

const NAV_ITEMS = [
  { id: 'about', label: UI_COPY.nav.about },
  { id: 'work', label: UI_COPY.nav.work },
  { id: 'timeline', label: UI_COPY.nav.timeline },
  { id: 'education', label: UI_COPY.nav.education },
  { id: 'skills', label: UI_COPY.nav.skills },
  { id: 'awards', label: UI_COPY.nav.awards },
] as const;

export function Navbar() {
  const { lang, toggleLang, t } = useLanguage();
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const heroThreshold = window.innerHeight * 1.15;
      setScrolledPastHero(window.scrollY > heroThreshold);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    smoothScrollTo(sectionId);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-[100] px-4 pt-3.5 sm:px-6 lg:px-8 pointer-events-none">
      <div className="mx-auto max-w-[1200px] pointer-events-auto">
        <div
          className={`flex items-center justify-between gap-4 lg:gap-8 rounded-full px-4 sm:px-6 py-2.5 transition-all duration-300 backdrop-blur-md ${
            scrolledPastHero
              ? 'bg-[#FFFDF9]/88 border border-[#1A2433]/10 shadow-[0_14px_34px_-14px_rgba(26,36,51,0.16)]'
              : 'bg-white/52 border border-white/75 shadow-[0_10px_28px_-14px_rgba(26,36,51,0.12)]'
          }`}
        >
          {/* Zone 1: Official Brand Logo */}
          <button
            type="button"
            onClick={() => handleNavClick('top')}
            aria-label={t(SITE_INFO.fullName)}
            className="flex items-center shrink-0 transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C46243] rounded-md px-1 py-0.5 cursor-pointer"
          >
            <img
              src={SITE_INFO.logos.primary}
              alt={t(SITE_INFO.fullName)}
              referrerPolicy="no-referrer"
              className="h-7 sm:h-8 w-auto object-contain select-none"
            />
          </button>

          {/* Zone 2: Clean Single-Line Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-5 lg:gap-7"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`relative py-1 text-[13px] lg:text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C46243] rounded-sm cursor-pointer ${
                    isActive
                      ? 'text-[#C46243]'
                      : 'text-[#1A2433]/80 hover:text-[#1A2433]'
                  }`}
                >
                  {t(item.label)}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] rounded-full bg-[#C46243] transition-transform duration-200 origin-center ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Language Toggle + Primary CTA */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={toggleLang}
              aria-label={lang === 'en' ? 'Switch to Arabic' : 'Switch to English'}
              className="inline-flex items-center justify-center rounded-full border border-[#1A2433]/14 bg-white/65 px-3 py-1.5 text-xs font-semibold text-[#1A2433] transition-colors duration-200 hover:bg-white hover:border-[#2B7A9E]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B7A9E] whitespace-nowrap shrink-0 cursor-pointer min-h-[34px]"
            >
              <span className={lang === 'en' ? 'text-[#C46243]' : 'text-[#5A6577]'}>EN</span>
              <span className="mx-1.5 text-[#1A2433]/25" aria-hidden="true">/</span>
              <span className={lang === 'ar' ? 'text-[#C46243]' : 'text-[#5A6577]'}>AR</span>
            </button>

            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#C46243] px-4 py-2 text-xs font-semibold text-[#FFFDF9] transition-all duration-200 hover:bg-[#B25336] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A2433] whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t(UI_COPY.nav.cta)}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#1A2433]/12 bg-white/70 text-[#1A2433] transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C46243] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="md:hidden mt-2.5 rounded-3xl bg-[#FFFDF9]/95 backdrop-blur-lg border border-[#1A2433]/10 shadow-[0_24px_48px_-16px_rgba(26,36,51,0.18)] p-4"
            >
              <div className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors min-h-[44px] cursor-pointer ${
                      activeSection === item.id
                        ? 'bg-[#C46243]/10 text-[#C46243]'
                        : 'text-[#1A2433] hover:bg-[#1A2433]/5'
                    }`}
                  >
                    <span>{t(item.label)}</span>
                  </button>
                ))}
              </div>
              <div className="mt-3 pt-3 border-t border-[#1A2433]/10">
                <button
                  type="button"
                  onClick={() => handleNavClick('contact')}
                  className="w-full rounded-full bg-[#C46243] px-5 py-3 text-sm font-semibold text-[#FFFDF9] min-h-[44px] cursor-pointer"
                >
                  {t(UI_COPY.nav.cta)}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
