import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Download, Mail, MapPin, Phone, Send } from 'lucide-react';
import { SITE_INFO, UI_COPY } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';

export function ContactFooter() {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState(
    UI_COPY.contact.form.projectTypes[0].value
  );
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 550);
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setMessage('');
    setProjectType(UI_COPY.contact.form.projectTypes[0].value);
    setSubmitted(false);
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-gradient-to-b from-[#FAF7F2] via-[#F4F1E8] to-[#ECF1EA] pt-24 md:pt-32 pb-12 px-5 sm:px-8 lg:px-12"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#E5A952]/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 -left-20 h-72 w-72 rounded-full bg-[#C46243]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1160px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Direct CV Contact Info, Phone, Email, CV Download & Socials */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-8"
          >
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#C46243] mb-3.5">
                {t(UI_COPY.contact.eyebrow)}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.95rem] font-semibold leading-[1.1] tracking-[-0.015em] text-[#1A2433]">
                {t(UI_COPY.contact.heading)}
              </h2>
              <p className="mt-4 text-[15px] sm:text-base leading-[1.75] text-[#5A6577]">
                {t(UI_COPY.contact.subtitle)}
              </p>
            </div>

            <div className="space-y-4 pt-2 border-t border-[#1A2433]/10">
              <div className="flex items-start gap-3">
                <Mail className="h-4.5 w-4.5 mt-1 shrink-0 text-[#C46243]" />
                <div>
                  <div className="text-xs text-[#5A6577]">
                    {t(UI_COPY.contact.directEmailLabel)}
                  </div>
                  <a
                    href={`mailto:${SITE_INFO.email}`}
                    className="text-base font-semibold text-[#1A2433] hover:text-[#C46243] transition-colors"
                  >
                    {SITE_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="h-4.5 w-4.5 mt-1 shrink-0 text-[#2B7A9E]" />
                <div>
                  <div className="text-xs text-[#5A6577]">
                    {t(UI_COPY.contact.phoneLabel)}
                  </div>
                  <a
                    href={SITE_INFO.phoneHref}
                    dir="ltr"
                    className="inline-block font-mono-tabular text-sm sm:text-base font-semibold text-[#1A2433] hover:text-[#2B7A9E] transition-colors"
                  >
                    {SITE_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="h-4.5 w-4.5 mt-1 shrink-0 text-[#E5A952]" />
                <div>
                  <div className="text-xs text-[#5A6577]">
                    {t(UI_COPY.contact.locationLabel)}
                  </div>
                  <div className="text-sm font-medium text-[#1A2433]">
                    {t(SITE_INFO.location)}
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links & Direct CV Download */}
            <div className="pt-2 space-y-4">
              <div>
                <div className="text-xs font-semibold text-[#5A6577] mb-3">
                  {t(UI_COPY.contact.socialsLabel)}
                </div>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5">
                  {SITE_INFO.socials.map((social) => (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center gap-1 text-sm font-semibold text-[#1A2433] hover:text-[#C46243] transition-colors"
                    >
                      <span>{social.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                    </a>
                  ))}
                </div>
              </div>

              <div>
                <a
                  href={SITE_INFO.cvPdfUrl}
                  download="Malik_Mehmetoglu_CV.pdf"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#2B7A9E] hover:text-[#C46243] transition-colors"
                >
                  <Download className="h-4 w-4" />
                  <span>{t(UI_COPY.about.downloadCv)}</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Clean Frosted Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="glass-card rounded-3xl p-6 sm:p-8 lg:p-10">
              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#3D7A5A]/15 text-[#3D7A5A]">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1A2433]">
                    {t(UI_COPY.contact.form.successTitle)}
                  </h3>
                  <p className="mx-auto max-w-md text-sm sm:text-base text-[#5A6577] leading-relaxed">
                    {t(UI_COPY.contact.form.successBody)}
                  </p>
                  <div className="pt-3">
                    <button
                      type="button"
                      onClick={resetForm}
                      className="inline-flex items-center justify-center rounded-full border border-[#1A2433]/15 bg-white px-5 py-2.5 text-sm font-semibold text-[#1A2433] hover:border-[#C46243] hover:text-[#C46243] transition-colors cursor-pointer"
                    >
                      {t(UI_COPY.contact.form.sendAnother)}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-[#1A2433] mb-2"
                      >
                        {t(UI_COPY.contact.form.name)}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t(UI_COPY.contact.form.namePlaceholder)}
                        className="w-full rounded-xl border border-[#1A2433]/14 bg-white/85 px-4 py-3 text-sm text-[#1A2433] placeholder:text-[#5A6577]/60 focus:border-[#C46243] focus:outline-none focus:ring-2 focus:ring-[#C46243]/20 transition"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-[#1A2433] mb-2"
                      >
                        {t(UI_COPY.contact.form.email)}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t(UI_COPY.contact.form.emailPlaceholder)}
                        className="w-full rounded-xl border border-[#1A2433]/14 bg-white/85 px-4 py-3 text-sm text-[#1A2433] placeholder:text-[#5A6577]/60 focus:border-[#C46243] focus:outline-none focus:ring-2 focus:ring-[#C46243]/20 transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-project-type"
                      className="block text-xs font-semibold text-[#1A2433] mb-2"
                    >
                      {t(UI_COPY.contact.form.projectType)}
                    </label>
                    <select
                      id="contact-project-type"
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="w-full rounded-xl border border-[#1A2433]/14 bg-white/85 px-4 py-3 text-sm text-[#1A2433] focus:border-[#C46243] focus:outline-none focus:ring-2 focus:ring-[#C46243]/20 transition cursor-pointer"
                    >
                      {UI_COPY.contact.form.projectTypes.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {t(opt.label)}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-[#1A2433] mb-2"
                    >
                      {t(UI_COPY.contact.form.message)}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={t(UI_COPY.contact.form.messagePlaceholder)}
                      className="w-full resize-none rounded-xl border border-[#1A2433]/14 bg-white/85 px-4 py-3 text-sm text-[#1A2433] placeholder:text-[#5A6577]/60 focus:border-[#C46243] focus:outline-none focus:ring-2 focus:ring-[#C46243]/20 transition"
                    />
                  </div>

                  <div className="pt-1">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#C46243] px-7 py-3.5 text-sm font-semibold text-[#FFFDF9] shadow-[0_12px_28px_-10px_rgba(196,98,67,0.6)] transition-all duration-200 hover:bg-[#B25336] hover:-translate-y-0.5 disabled:opacity-65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A2433] focus-visible:ring-offset-2 cursor-pointer"
                    >
                      <span>
                        {submitting
                          ? t(UI_COPY.contact.form.sending)
                          : t(UI_COPY.contact.form.submit)}
                      </span>
                      <Send className="h-4 w-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>

        {/* Minimal Editorial Footer Bar */}
        <div className="mt-20 pt-8 border-t border-[#1A2433]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5A6577]">
          <img
            src={SITE_INFO.logos.primary}
            alt={t(SITE_INFO.fullName)}
            referrerPolicy="no-referrer"
            className="h-8 sm:h-9 w-auto object-contain select-none"
          />
          <div>{t(SITE_INFO.copyright)}</div>
        </div>
      </div>
    </footer>
  );
}
