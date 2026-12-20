import React, { useState } from 'react';
import { ChevronDown, Search, Phone } from 'lucide-react';
import { HospitalConfig, Language } from '../../types';
import { faqData } from '../../data/faqData';
import { translations } from '../../translations';

interface FaqPageProps {
  currentLang: Language;
  config: HospitalConfig;
}

export default function FaqPage({ currentLang, config }: FaqPageProps) {
  const t = (key: string) => translations[key]?.[currentLang] || translations[key]?.en || key;
  const isRtl = currentLang === 'ps' || currentLang === 'dr';
  const [openId, setOpenId] = useState<number | null>(1);
  const [query, setQuery] = useState('');

  const filtered = faqData.filter((item) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      item.question.en.toLowerCase().includes(q) ||
      item.answer.en.toLowerCase().includes(q) ||
      item.question.ps.includes(q) ||
      item.question.dr.includes(q)
    );
  });

  return (
    <div className="w-full pb-16">
      <section className="bg-navy-900 bg-medical-pattern text-white py-14">
        <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${isRtl ? 'text-right' : 'text-left'}`}>
          <p className="border-s-2 border-brand-green-500 ps-3 text-brand-green-400 text-xs font-bold uppercase tracking-[0.2em] mb-3">
            Patient Help Desk
          </p>
          <h1 className="font-brand text-3xl sm:text-4xl lg:text-5xl font-extrabold">
            {t('navFaq')}
          </h1>
          <p className="mt-3 text-slate-200 max-w-2xl text-sm sm:text-base">
            Quick answers about appointments, 24/7 emergency care, ambulance dispatch, diagnostics, and maternity privacy.
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        <div className="relative">
          <Search size={17} className="absolute start-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={currentLang === 'en' ? 'Search questions...' : 'پوښتنې ولټوئ...'}
            aria-label="Search frequently asked questions"
            className="w-full ps-11 pe-4 py-3.5 rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-navy-950 text-sm text-navy-900 dark:text-white shadow-xs"
          />
        </div>

        <div className="space-y-3">
          {filtered.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`rounded-2xl border bg-white dark:bg-navy-950 overflow-hidden transition-colors ${
                  isOpen
                    ? 'border-brand-green-500 shadow-sm'
                    : 'border-slate-200 dark:border-white/10'
                }`}
              >
                <button
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className={`w-full flex items-center justify-between gap-4 p-5 cursor-pointer ${isRtl ? 'text-right' : 'text-left'}`}
                >
                  <div>
                    <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-brand-green-600 dark:text-brand-green-400 mb-1">
                      {item.category[currentLang]}
                    </span>
                    <h2 className="text-sm sm:text-base font-extrabold text-navy-900 dark:text-white">
                      {item.question[currentLang]}
                    </h2>
                  </div>
                  <ChevronDown
                    size={20}
                    className={`shrink-0 text-slate-400 transition-transform ${isOpen ? 'rotate-180 text-brand-green-600' : ''}`}
                  />
                </button>
                {isOpen && (
                  <div className={`px-5 pb-5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-white/10 pt-3.5 ${isRtl ? 'text-right' : 'text-left'}`}>
                    {item.answer[currentLang]}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="p-6 rounded-2xl bg-navy-900 text-white flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-extrabold">Still have a question?</h3>
            <p className="text-xs text-slate-300 mt-0.5">Call our hospital reception desk anytime.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href={`tel:${config.generalPhone}`}
              dir="ltr"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-green-600 text-white text-xs font-bold"
            >
              <Phone size={14} /> {config.generalPhone}
            </a>
            <a
              href={`tel:${config.ambulancePhone}`}
              dir="ltr"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-navy-900 text-xs font-bold"
            >
              <Phone size={14} /> {config.ambulancePhone}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
