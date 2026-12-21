import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, Copy, Check, ZoomIn, Loader2 } from 'lucide-react';
import { ContactMessage, HospitalConfig, Language } from '../../types';
import { translations } from '../../translations';

interface ContactPageProps {
  currentLang: Language;
  config: HospitalConfig;
  onMessageCreated: (msg: ContactMessage) => void;
  onOpenLightbox: (url: string, title: string, subtitle?: string) => void;
}

export default function ContactPage({
  currentLang,
  config,
  onMessageCreated,
  onOpenLightbox,
}: ContactPageProps) {
  const t = (key: string) => translations[key]?.[currentLang] || translations[key]?.en || key;
  const isRtl = currentLang === 'ps' || currentLang === 'dr';

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !message.trim()) return;
    setSubmitting(true);
    const payload = {
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      subject: subject.trim() || 'General Inquiry',
      message: message.trim(),
    };

    try {
      const res = await fetch('/api/submit-contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('Error');
      const data = await res.json();
      onMessageCreated(data.messageRecord);
    } catch {
      onMessageCreated({
        id: 'MSG-' + Date.now().toString().slice(-6),
        ...payload,
        createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
        status: 'Unread',
      });
    } finally {
      setSubmitting(false);
      setSubmitted(true);
      setFullName('');
      setPhone('');
      setEmail('');
      setSubject('');
      setMessage('');
    }
  };

  return (
    <div className="w-full pb-16">
      <section className="bg-navy-900 bg-medical-pattern text-white py-14">
        <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${isRtl ? 'text-right' : 'text-left'}`}>
          <p className="border-s-2 border-brand-green-500 ps-3 text-brand-green-400 text-xs font-bold uppercase tracking-[0.2em] mb-3">
            {t('shortLocation')}
          </p>
          <h1 className="font-brand text-3xl sm:text-4xl lg:text-5xl font-extrabold">
            {t('contactTitle')}
          </h1>
          <p className="mt-3 text-slate-200 max-w-2xl text-sm sm:text-base">
            {t('workingHoursText')}
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        {/* Official Contact Card echoing the exact letterhead design (Image 2) */}
        <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-navy-950">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-slate-200 dark:divide-white/10">
            {/* Phone 1 */}
            <div className="p-6 flex items-start justify-between gap-3">
              <div className="flex items-start gap-3.5">
                <span className="w-11 h-11 rounded-full bg-brand-green-600 text-white flex items-center justify-center shrink-0">
                  <Phone size={19} />
                </span>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Primary / Reception
                  </div>
                  <a
                    href={`tel:${config.generalPhone}`}
                    dir="ltr"
                    className="block text-base font-extrabold text-navy-900 dark:text-white hover:text-brand-green-600 mt-0.5"
                  >
                    {config.generalPhone}
                  </a>
                </div>
              </div>
              <button
                onClick={() => handleCopy(config.generalPhone, 'p1')}
                aria-label="Copy primary phone number"
                className="p-1.5 rounded-lg text-slate-400 hover:text-brand-green-600 cursor-pointer"
              >
                {copiedKey === 'p1' ? <Check size={16} className="text-brand-green-600" /> : <Copy size={16} />}
              </button>
            </div>

            {/* Phone 2 */}
            <div className="p-6 flex items-start justify-between gap-3">
              <div className="flex items-start gap-3.5">
                <span className="w-11 h-11 rounded-full bg-brand-green-600 text-white flex items-center justify-center shrink-0">
                  <Phone size={19} />
                </span>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Emergency / Ambulance
                  </div>
                  <a
                    href={`tel:${config.ambulancePhone}`}
                    dir="ltr"
                    className="block text-base font-extrabold text-navy-900 dark:text-white hover:text-brand-green-600 mt-0.5"
                  >
                    {config.ambulancePhone}
                  </a>
                </div>
              </div>
              <button
                onClick={() => handleCopy(config.ambulancePhone, 'p2')}
                aria-label="Copy secondary phone number"
                className="p-1.5 rounded-lg text-slate-400 hover:text-brand-green-600 cursor-pointer"
              >
                {copiedKey === 'p2' ? <Check size={16} className="text-brand-green-600" /> : <Copy size={16} />}
              </button>
            </div>

            {/* Email */}
            <div className="p-6 flex items-start justify-between gap-3">
              <div className="flex items-start gap-3.5 min-w-0">
                <span className="w-11 h-11 rounded-full bg-brand-green-600 text-white flex items-center justify-center shrink-0">
                  <Mail size={19} />
                </span>
                <div className="min-w-0">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Official Email
                  </div>
                  <a
                    href={`mailto:${config.email}`}
                    dir="ltr"
                    className="block text-xs sm:text-sm font-extrabold text-navy-900 dark:text-white hover:text-brand-green-600 mt-0.5 break-all"
                  >
                    {config.email}
                  </a>
                </div>
              </div>
              <button
                onClick={() => handleCopy(config.email, 'em')}
                aria-label="Copy email address"
                className="p-1.5 rounded-lg text-slate-400 hover:text-brand-green-600 cursor-pointer shrink-0"
              >
                {copiedKey === 'em' ? <Check size={16} className="text-brand-green-600" /> : <Copy size={16} />}
              </button>
            </div>

            {/* Address */}
            <div className="p-6 flex items-start gap-3.5">
              <span className="w-11 h-11 rounded-full bg-navy-900 text-brand-green-400 flex items-center justify-center shrink-0">
                <MapPin size={19} />
              </span>
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Location
                </div>
                <div className="text-xs sm:text-sm font-extrabold text-navy-900 dark:text-white mt-0.5">
                  Near Sarobi Village, Khost, Afghanistan
                </div>
                <div className="text-xs font-bold text-brand-green-600 dark:text-brand-green-400">
                  Postal Code: 2559
                </div>
              </div>
            </div>
          </div>

          <div className="bg-navy-900 text-white px-6 py-3 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
            <span className="flex items-center gap-2">
              <Clock size={14} className="text-brand-green-400" />
              <span>{t('workingHoursVal')} · {t('emergencyOpen24h')}</span>
            </span>
            <button
              onClick={() =>
                onOpenLightbox(
                  '/images/alhayat-letterhead.jpg',
                  'Official Alhayat Medical Complex Letterhead',
                  '0093766864121 · 0093766003480 · Info@alhayatmedicalcomplex.com · Khost Afghanistan'
                )
              }
              className="inline-flex items-center gap-1.5 text-brand-green-400 hover:text-white cursor-pointer"
            >
              <ZoomIn size={14} /> View Official Letterhead
            </button>
          </div>
        </div>

        {/* Form + Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 bg-white dark:bg-navy-950 rounded-2xl border border-slate-200 dark:border-white/10 p-6 sm:p-8 shadow-xs">
            <h2 className="text-xl font-extrabold text-navy-900 dark:text-white mb-5">
              {t('contactFormHeadline')}
            </h2>

            {submitted && (
              <div className="mb-5 p-4 rounded-xl bg-brand-green-50 dark:bg-brand-green-700/20 border border-brand-green-200 dark:border-brand-green-700/50 text-brand-green-800 dark:text-brand-green-100 text-sm font-semibold flex items-center gap-2.5">
                <CheckCircle2 size={20} className="shrink-0" />
                <span>{t('messageSuccess')}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className={`space-y-4 ${isRtl ? 'text-right' : 'text-left'}`}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="c-name" className="block text-xs font-bold text-navy-900 dark:text-slate-200 mb-1.5">
                    {t('fullNameLabel')} *
                  </label>
                  <input
                    id="c-name"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-white/15 bg-slate-50 dark:bg-navy-900 text-sm text-navy-900 dark:text-white"
                  />
                </div>
                <div>
                  <label htmlFor="c-phone" className="block text-xs font-bold text-navy-900 dark:text-slate-200 mb-1.5">
                    {t('phoneLabel')} *
                  </label>
                  <input
                    id="c-phone"
                    type="tel"
                    dir="ltr"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-white/15 bg-slate-50 dark:bg-navy-900 text-sm text-navy-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="c-email" className="block text-xs font-bold text-navy-900 dark:text-slate-200 mb-1.5">
                    {t('emailLabel')}
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    dir="ltr"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-white/15 bg-slate-50 dark:bg-navy-900 text-sm text-navy-900 dark:text-white"
                  />
                </div>
                <div>
                  <label htmlFor="c-subject" className="block text-xs font-bold text-navy-900 dark:text-slate-200 mb-1.5">
                    {t('subjectLabel')}
                  </label>
                  <input
                    id="c-subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-white/15 bg-slate-50 dark:bg-navy-900 text-sm text-navy-900 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="c-message" className="block text-xs font-bold text-navy-900 dark:text-slate-200 mb-1.5">
                  {t('messageLabel')} *
                </label>
                <textarea
                  id="c-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-white/15 bg-slate-50 dark:bg-navy-900 text-sm text-navy-900 dark:text-white"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-brand-green-600 hover:bg-brand-green-700 text-white font-bold text-sm transition-colors cursor-pointer"
              >
                {submitting ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                <span>{t('sendMessageBtn')}</span>
              </button>
            </form>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 shadow-xs bg-white dark:bg-navy-950 h-[360px] lg:h-[420px]">
              <iframe
                title="Alhayat Medical Complex Khost Map"
                src="https://www.google.com/maps?q=33.4567,69.9889&z=13&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="p-4 rounded-xl bg-navy-50 dark:bg-navy-900 border border-slate-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs">
              <span className="font-semibold text-navy-900 dark:text-white">
                Near Sarobi Village, Khost, Afghanistan · Postal Code: 2559
              </span>
              <a
                href="https://www.google.com/maps?q=33.4567,69.9889"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-brand-green-600 dark:text-brand-green-400 hover:underline"
              >
                Open in Google Maps →
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
